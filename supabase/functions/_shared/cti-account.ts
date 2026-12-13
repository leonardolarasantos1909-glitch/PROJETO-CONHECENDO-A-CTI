import { createClient, type SupabaseClient } from "npm:@supabase/supabase-js@2.120.0";

export const privateBucket = "cti-private-files";

type EdgeDatabase = {
  public: {
    Tables: {
      files: {
        Row: { id: string; user_id: string; kind: string; path: string | null; media_type: string | null; bytes: number };
        Insert: never;
        Update: never;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      begin_cti_account_deletion: { Args: { p_user_id: string }; Returns: undefined };
      cti_account_deletion_paths: { Args: { p_user_id: string }; Returns: string[] };
    };
  };
};

export function handleAccountRequest(
  handler: (request: Request, identity: Identity, reply: Reply) => Promise<Response>,
) {
  return async (request: Request) => {
    const origin = request.headers.get("origin");
    const origins = Deno.env.get("CTI_ALLOWED_ORIGINS")?.split(",").map((entry) => entry.trim()).filter(Boolean) ?? [];
    const allowed = !origin || origins.length === 0 || origins.includes(origin);
    const headers = new Headers({
      "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-file-id",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Cache-Control": "no-store",
      "Content-Type": "application/json; charset=utf-8",
      Vary: "Origin",
      "X-Content-Type-Options": "nosniff",
    });
    if (allowed && origin) headers.set("Access-Control-Allow-Origin", origin);
    const reply: Reply = (status, body) => new Response(JSON.stringify(body), { headers, status });

    if (!allowed) return reply(403, { error: "origin_not_allowed" });
    if (request.method === "OPTIONS") return new Response(null, { headers, status: 204 });
    if (request.method !== "POST") return reply(405, { error: "method_not_allowed" });

    const authorization = request.headers.get("authorization") ?? "";
    const jwt = authorization.match(/^Bearer ([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/i)?.[1];
    if (!jwt) return reply(401, { error: "sign_in_required" });

    const url = Deno.env.get("SUPABASE_URL");
    const publicKey = Deno.env.get("CTI_AUTH_PUBLIC_KEY") || Deno.env.get("SUPABASE_ANON_KEY");
    const serviceKey = Deno.env.get("CTI_AUTH_SERVICE_KEY") || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !publicKey || !serviceKey) return reply(503, { error: "service_unavailable" });

    const auth = { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false };
    const caller = createClient<EdgeDatabase>(url, publicKey, { auth, global: { headers: { Authorization: `Bearer ${jwt}` } } });
    try {
      const { data, error } = await caller.auth.getUser(jwt);
      if (error || !data.user || data.user.is_anonymous) return reply(401, { error: "sign_in_required" });
      const service = createClient<EdgeDatabase>(url, serviceKey, { auth });
      return await handler(request, { caller, service, userId: data.user.id, jwt }, reply);
    } catch {
      return reply(503, { error: "service_unavailable" });
    }
  };
}

type Reply = (status: number, body: Record<string, unknown>) => Response;
type Identity = { caller: SupabaseClient<EdgeDatabase>; service: SupabaseClient<EdgeDatabase>; userId: string; jwt: string };

/** Read claims only after GoTrue has verified the same access token. */
export function authenticationMethods(verifiedToken: string): unknown {
  const value = verifiedToken.split(".")[1].replaceAll("-", "+").replaceAll("_", "/");
  try {
    return JSON.parse(atob(value.padEnd(Math.ceil(value.length / 4) * 4, "="))).amr;
  } catch {
    return undefined;
  }
}
