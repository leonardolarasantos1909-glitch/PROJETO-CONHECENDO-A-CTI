import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import {
  authConfigured,
  finishAuthRedirect,
  getV2Client,
  readAuthReturn,
  readRecoveryUser,
  saveRecoveryUser,
} from "./account-auth";

export const studyRoles = {
  estudante: "Estudante de enfermagem",
  tecnico: "Técnico de enfermagem",
  enfermeiro: "Enfermeiro",
  professor: "Professor",
  outro: "Outro perfil",
} as const;

export type StudyRole = keyof typeof studyRoles;
export type V2ProfileInfo = {
  id: string;
  name: string;
  interest: string;
  role: StudyRole | null;
  created_at: string;
};
export type V2ProfileUpdate = Pick<V2ProfileInfo, "name" | "interest" | "role">;

type AccountState = {
  client: SupabaseClient | null;
  user: User | null;
  profile: V2ProfileInfo | null;
  configured: boolean;
  loading: boolean;
  profileLoading: boolean;
  flow: "normal" | "recovery";
  error: string;
  saveProfile: (update: V2ProfileUpdate) => Promise<void>;
  clearRecovery: () => void;
  signOut: () => Promise<void>;
};

const AccountContext = createContext<AccountState | null>(null);
let callback:
  | {
      code: string;
      response: ReturnType<SupabaseClient["auth"]["exchangeCodeForSession"]>;
    }
  | undefined;

function exchangeOnce(client: SupabaseClient, code: string) {
  if (callback?.code !== code)
    callback = { code, response: client.auth.exchangeCodeForSession(code) };
  return callback.response;
}

export function V2AccountProvider({ children }: { children: ReactNode }) {
  const [client, setClient] = useState<SupabaseClient | null>(null);
  const [sessionUser, setSessionUser] = useState<User | null>(null);
  const [storedProfile, setStoredProfile] = useState<V2ProfileInfo | null>(
    null,
  );
  const [loadedProfileFor, setLoadedProfileFor] = useState<string | null>(null);
  const [recoveryUser, setRecoveryUser] = useState(readRecoveryUser);
  const [loading, setLoading] = useState(authConfigured);
  const [error, setError] = useState("");
  const flow =
    sessionUser && sessionUser.id === recoveryUser ? "recovery" : "normal";
  const user = loading || flow === "recovery" ? null : sessionUser;
  const profile = user && storedProfile?.id === user.id ? storedProfile : null;
  const profileLoading = Boolean(user && loadedProfileFor !== user.id);

  function setRecovery(userId: string | null) {
    saveRecoveryUser(userId);
    setRecoveryUser(userId);
  }

  useEffect(() => {
    if (!authConfigured) return;
    let active = true;
    let stop: (() => void) | undefined;
    const incoming = readAuthReturn(new URL(window.location.href));

    async function start() {
      try {
        const instance = await getV2Client();
        if (!active || !instance) return;
        setClient(instance);
        const { data } = instance.auth.onAuthStateChange((event, session) => {
          if (!active) return;
          setSessionUser(session?.user ?? null);
          if (event === "PASSWORD_RECOVERY" && session)
            setRecovery(session.user.id);
          if (event === "SIGNED_OUT") {
            setRecovery(null);
            setStoredProfile(null);
            setLoadedProfileFor(null);
          }
        });
        stop = () => data.subscription.unsubscribe();
        const redemption =
          incoming?.code && !incoming.hasError
            ? await exchangeOnce(instance, incoming.code)
            : null;
        const session = await instance.auth.getSession();
        if (!active) return;
        setSessionUser(session.data.session?.user ?? null);
        if (incoming) {
          const data = redemption?.data;
          const recovering =
            data && "redirectType" in data && data.redirectType === "recovery";
          const succeeded = Boolean(
            data?.session &&
              !redemption?.error &&
              (incoming.mode !== "recover" || recovering),
          );
          if (recovering && succeeded && data.session)
            setRecovery(data.session.user.id);
          if (!succeeded)
            setError(
              "Não foi possível concluir o acesso pelo link. Solicite um novo link ou entre novamente.",
            );
          finishAuthRedirect(recovering ? "recover" : incoming.mode, succeeded);
          callback = undefined;
        } else if (session.error) {
          setError(
            "Não foi possível recuperar a sessão. Entre novamente quando houver conexão.",
          );
        }
      } catch {
        if (!active) return;
        setError(
          "O serviço de contas está indisponível. A consulta como visitante continua disponível.",
        );
        if (incoming) finishAuthRedirect(incoming.mode, false);
      } finally {
        if (active) setLoading(false);
      }
    }

    void start();
    return () => {
      active = false;
      stop?.();
    };
  }, []);

  useEffect(() => {
    if (!client || !user) return;
    const id = user.id;
    let active = true;
    void client
      .from("profiles")
      .select("id,name,interest,role,created_at")
      .eq("id", id)
      .maybeSingle()
      .then(({ data, error: failure }) => {
        if (!active) return;
        if (failure)
          setError(
            "Não foi possível carregar as preferências da conta. Você pode tentar novamente ao voltar ao perfil.",
          );
        setStoredProfile(data ? (data as V2ProfileInfo) : null);
        setLoadedProfileFor(id);
      });
    return () => {
      active = false;
    };
  }, [client, user?.id]);

  async function saveProfile(update: V2ProfileUpdate) {
    if (!client || !user) throw new Error("Sign-in required");
    const name = update.name.trim();
    const interest = update.interest.trim();
    if (
      name.length > 80 ||
      interest.length > 120 ||
      (update.role && !Object.hasOwn(studyRoles, update.role))
    ) {
      throw new Error("Invalid profile");
    }
    const { data, error: failure } = await client
      .from("profiles")
      .upsert(
        { id: user.id, name, interest, role: update.role },
        { onConflict: "id" },
      )
      .select("id,name,interest,role,created_at")
      .single();
    if (failure) throw failure;
    setStoredProfile(data as V2ProfileInfo);
    setError("");
  }

  async function signOut() {
    if (!client) return;
    const { error: failure } = await client.auth.signOut({ scope: "local" });
    if (failure) throw failure;
    setSessionUser(null);
    setStoredProfile(null);
    setLoadedProfileFor(null);
    setRecovery(null);
    setError("");
  }

  return (
    <AccountContext.Provider
      value={{
        client,
        user,
        profile,
        configured: authConfigured,
        loading,
        profileLoading,
        flow,
        error,
        saveProfile,
        clearRecovery: () => setRecovery(null),
        signOut,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
}

export function useV2Account() {
  const account = useContext(AccountContext);
  if (!account) throw new Error("V2AccountProvider ausente.");
  return account;
}
