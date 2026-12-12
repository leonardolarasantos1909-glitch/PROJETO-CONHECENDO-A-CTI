import { authenticationMethods, handleAccountRequest, privateBucket } from "../_shared/cti-account.ts";
import { confirmsAccountDeletion, recentAuthentication } from "../_shared/file-safety.ts";

Deno.serve(handleAccountRequest(async (request, { service, userId, jwt }, reply) => {
  if (!recentAuthentication(authenticationMethods(jwt))) return reply(403, { error: "recent_sign_in_required" });
  if (!await confirmsAccountDeletion(request)) return reply(400, { error: "confirmation_required" });

  const pending = () => reply(503, { error: "deletion_incomplete" });
  const { error: markError } = await service.rpc("begin_cti_account_deletion", { p_user_id: userId });
  if (markError) return pending();

  const bucket = service.storage.from(privateBucket);
  // Re-read page zero after deletion. The RPC is restricted to this account's
  // prefix and a cleanup can safely resume after a transient failure.
  for (let pass = 0; pass <= 10; pass++) {
    const { data: paths, error: pathsError } = await service.rpc("cti_account_deletion_paths", { p_user_id: userId });
    if (pathsError || !Array.isArray(paths)) return pending();
    if (!paths.length) {
      const { error: accountError } = await service.auth.admin.deleteUser(userId);
      return accountError ? pending() : reply(200, { deleted: true });
    }
    const { error: storageError } = await bucket.remove(paths);
    if (storageError) return pending();
  }
  return pending();
}));
