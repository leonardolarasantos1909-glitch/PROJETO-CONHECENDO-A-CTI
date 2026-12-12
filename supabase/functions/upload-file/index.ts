import { handleAccountRequest, privateBucket } from "../_shared/cti-account.ts";
import { maxFileBytes, matchesMediaType, readFileBody, validFileId } from "../_shared/file-safety.ts";

Deno.serve(handleAccountRequest(async (request, { caller, service, userId }, reply) => {
  const id = request.headers.get("x-file-id") ?? "";
  if (!validFileId(id) || !request.body || request.headers.get("content-type") !== "application/octet-stream") {
    return reply(400, { error: "invalid_upload" });
  }

  const fields = "id,path,media_type,bytes";
  const reserved = () => caller.from("files").select(fields).eq("id", id).eq("user_id", userId).eq("kind", "upload").maybeSingle();
  const { data: file, error } = await reserved();
  if (error) return reply(503, { error: "upload_unavailable" });
  if (!file || file.path !== `${userId}/${id}` || !file.media_type) return reply(404, { error: "file_reservation_missing" });
  if (!Number.isSafeInteger(file.bytes) || file.bytes < 1 || file.bytes > maxFileBytes) return reply(413, { error: "file_size_exceeded" });

  const body = await readFileBody(request.body, file.bytes);
  if (!body) return reply(413, { error: "file_size_mismatch" });
  if (!matchesMediaType(body, file.media_type)) return reply(415, { error: "invalid_file_type" });

  const bucket = service.storage.from(privateBucket);
  const { error: uploadError } = await bucket.upload(file.path, body, {
    contentType: file.media_type,
    cacheControl: "0",
    upsert: false,
  });
  if (uploadError) return reply(409, { error: "upload_not_completed" });

  const { data: stillReserved, error: checkError } = await reserved();
  if (checkError || !stillReserved) {
    // Compensate if the reservation was cancelled or owner requested deletion
    // while the upload was streaming. Never reveal another account's metadata.
    const { error: removalError } = await bucket.remove([file.path]);
    return reply(removalError ? 503 : 409, { error: "upload_reservation_changed" });
  }
  return reply(200, { uploaded: true });
}));
