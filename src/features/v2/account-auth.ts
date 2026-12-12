import type { SupabaseClient } from "@supabase/supabase-js";

export type AuthReturn = "login" | "confirm" | "recover";

const redirectMarker = "cti-auth";

function publicKey(value: string) {
  if (/^sb_publishable_[A-Za-z0-9_-]+$/.test(value)) return true;
  const segments = value.split(".");
  if (segments.length !== 3) return false;
  try {
    const payload = segments[1].replaceAll("-", "+").replaceAll("_", "/");
    return JSON.parse(atob(payload)).role === "anon";
  } catch {
    return false;
  }
}

export function validAuthConfig(url: string, key: string) {
  if (!publicKey(key)) return false;
  try {
    const endpoint = new URL(url);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(
      endpoint.hostname,
    );
    return (
      !endpoint.username &&
      !endpoint.password &&
      !endpoint.hash &&
      !endpoint.search &&
      (endpoint.protocol === "https:" ||
        (endpoint.protocol === "http:" && local))
    );
  } catch {
    return false;
  }
}

const configuredUrl = String(import.meta.env.VITE_SUPABASE_URL ?? "").trim();
const configuredKey = String(
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? "",
).trim();
export const authConfigured = validAuthConfig(configuredUrl, configuredKey);
export const googleEnabled =
  import.meta.env.VITE_SUPABASE_GOOGLE_ENABLED === "true";
const authStorageKey = authConfigured
  ? `cti-conecta-v2-auth:${new URL(configuredUrl).href.replace(/\/$/, "")}`
  : "cti-conecta-v2-auth";
const recoveryStorageKey = `${authStorageKey}:recovery`;

export function readRecoveryUser() {
  try {
    return sessionStorage.getItem(recoveryStorageKey);
  } catch {
    return null;
  }
}

export function saveRecoveryUser(userId: string | null) {
  try {
    if (userId) sessionStorage.setItem(recoveryStorageKey, userId);
    else sessionStorage.removeItem(recoveryStorageKey);
  } catch {
    // The current page keeps the recovery state when storage is unavailable.
  }
}

export function authRedirectTo(mode: AuthReturn) {
  const url = new URL("/", window.location.origin);
  url.searchParams.set(redirectMarker, mode);
  return url.href;
}

export function readAuthReturn(url: URL) {
  const marker = url.searchParams.get(redirectMarker);
  if (marker !== "login" && marker !== "confirm" && marker !== "recover")
    return null;
  const hash = new URLSearchParams(url.hash.slice(1));
  return {
    mode: marker,
    code: url.searchParams.get("code"),
    hasError:
      url.searchParams.has("error") ||
      hash.has("error") ||
      hash.has("error_code"),
  } as const;
}

export function finishAuthRedirect(mode: AuthReturn, succeeded: boolean) {
  const destination = new URL(window.location.href);
  for (const name of [
    redirectMarker,
    "code",
    "sb_flow_id",
    "error",
    "error_code",
    "error_description",
  ]) {
    destination.searchParams.delete(name);
  }
  const hash = succeeded
    ? mode === "recover"
      ? "#perfil?view=recuperar"
      : "#perfil"
    : "#perfil?view=entrar";
  destination.hash = "";
  history.replaceState(history.state, "", destination);
  window.location.replace(hash);
}

const memory = new Map<string, string>();
let database: Promise<IDBDatabase> | undefined;

function getAuthDatabase() {
  database ??= new Promise((resolve, reject) => {
    const request = indexedDB.open("cti-conecta-v2-session", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("session");
    request.onerror = () =>
      reject(new Error("Armazenamento de sessão indisponível."));
    request.onblocked = () =>
      reject(new Error("Armazenamento de sessão ocupado."));
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => {
        db.close();
        database = undefined;
      };
      resolve(db);
    };
  });
  return database;
}

async function sessionTransaction<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
) {
  const db = await getAuthDatabase();
  return new Promise<T>((resolve, reject) => {
    const transaction = db.transaction("session", mode);
    const request = run(transaction.objectStore("session"));
    transaction.oncomplete = () => resolve(request.result);
    transaction.onabort = () =>
      reject(transaction.error ?? new Error("Sessão local indisponível."));
    transaction.onerror = () =>
      reject(transaction.error ?? new Error("Sessão local indisponível."));
  });
}

const authStorage = {
  async getItem(key: string) {
    try {
      const value: unknown = await sessionTransaction("readonly", (store) =>
        store.get(key),
      );
      return typeof value === "string" ? value : null;
    } catch {
      try {
        return sessionStorage.getItem(key);
      } catch {
        return memory.get(key) ?? null;
      }
    }
  },
  async setItem(key: string, value: string) {
    try {
      await sessionTransaction("readwrite", (store) => store.put(value, key));
    } catch {
      try {
        sessionStorage.setItem(key, value);
      } catch {
        memory.set(key, value);
      }
    }
  },
  async removeItem(key: string) {
    memory.delete(key);
    try {
      sessionStorage.removeItem(key);
    } catch {
      /* Fallback storage can be blocked. */
    }
    try {
      await sessionTransaction("readwrite", (store) => store.delete(key));
    } catch {
      /* Session may only exist in memory. */
    }
  },
};

let clientPromise: Promise<SupabaseClient> | undefined;

export function getV2Client() {
  if (!authConfigured) return Promise.resolve(null);
  clientPromise ??= import("@supabase/supabase-js")
    .then(({ createClient }) =>
      createClient(configuredUrl, configuredKey, {
        auth: {
          flowType: "pkce",
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: false,
          storageKey: authStorageKey,
          storage: authStorage,
        },
      }),
    )
    .catch((error) => {
      clientPromise = undefined;
      throw error;
    });
  return clientPromise;
}

export function publicAuthMessage(error: unknown) {
  const code =
    typeof error === "object" && error && "code" in error ? error.code : "";
  switch (code) {
    case "invalid_credentials":
      return "E-mail ou senha incorretos.";
    case "email_not_confirmed":
      return "Confira seu e-mail e confirme a conta antes de entrar.";
    case "same_password":
      return "Escolha uma senha diferente da atual.";
    case "weak_password":
      return "Escolha uma senha mais forte com pelo menos 8 caracteres.";
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
      return "Limite de tentativas atingido. Aguarde antes de tentar novamente.";
    case "otp_expired":
    case "flow_state_expired":
      return "O link expirou. Solicite um novo link.";
    default:
      return "A solicitação não pôde ser concluída. Confira a conexão e tente novamente.";
  }
}
