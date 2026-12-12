import type { SupabaseClient, User } from "@supabase/supabase-js";

const exportTables = [
  { name: "profiles", owner: "id", order: ["id"] },
  { name: "learning_records", owner: "user_id", order: ["kind", "key"] },
  { name: "folders", owner: "user_id", order: ["id"] },
  { name: "files", owner: "user_id", order: ["id"] },
] as const;

export async function accountExport(
  client: SupabaseClient,
  user: User,
  signal: AbortSignal,
) {
  const pageSize = 250;
  const tables = await Promise.all(
    exportTables.map(async ({ name, owner, order }) => {
      const rows: unknown[] = [];
      for (let offset = 0; ; offset += pageSize) {
        let query = client.from(name).select("*").eq(owner, user.id);
        for (const field of order) query = query.order(field);
        const result = await query
          .range(offset, offset + pageSize - 1)
          .abortSignal(signal);
        if (result.error) throw result.error;
        rows.push(...result.data);
        if (result.data.length < pageSize) break;
      }
      return [name, rows] as const;
    }),
  );
  return {
    formato: "cti-conecta-2.0",
    exportadoEm: new Date().toISOString(),
    conta: { id: user.id, email: user.email, cadastro: user.created_at },
    ...Object.fromEntries(tables),
  };
}

export function downloadAccountExport(data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "cti-conecta-dados-pessoais.json";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function accountDeletionMessage(error: unknown) {
  if (
    typeof error === "object" &&
    error &&
    "context" in error &&
    error.context instanceof Response
  ) {
    const response = error.context;
    try {
      const details: unknown = await response.json();
      if (typeof details === "object" && details && "error" in details) {
        if (details.error === "recent_sign_in_required")
          return "Saia e entre novamente na conta antes de confirmar a exclusão.";
        if (details.error === "deletion_incomplete")
          return "A exclusão ainda não terminou. Alguns arquivos podem ter sido removidos. Entre novamente e repita a solicitação.";
        if (details.error === "sign_in_required")
          return "Entre para confirmar a exclusão da conta.";
      }
    } catch {
      /* Render a safe localized message when JSON is unavailable. */
    }
  }
  return "Não foi possível confirmar a exclusão. Verifique a conexão e tente novamente.";
}
