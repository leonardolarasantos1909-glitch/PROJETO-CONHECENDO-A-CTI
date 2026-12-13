import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowLeft,
  Bell,
  BookOpen,
  Bookmark,
  Download,
  Eye,
  EyeOff,
  Folder,
  LogOut,
  Settings,
  Shield,
  Target,
  Trash2,
  UserRound,
} from "lucide-react";
import {
  studyRoles,
  useV2Account,
  type StudyRole,
  type V2ProfileInfo,
} from "./account";
import {
  authRedirectTo,
  googleEnabled,
  publicAuthMessage,
} from "./account-auth";
import {
  accountDeletionMessage,
  accountExport,
  downloadAccountExport,
} from "./account-export";
import { ProfileAvatar, ProfilePhotoSettings } from "./V2ProfilePhoto";
import "./v2-account.css";

export type V2ThemePreference = "system" | "light" | "dark";

type ProfileProps = {
  view?: string | null;
  syncStatus?: string;
  theme?: V2ThemePreference;
  onTheme?: (theme: V2ThemePreference) => void;
  onClearLocal?: () => void | Promise<void>;
};

type AuthView = "entrar" | "criar" | "esqueci" | "recuperar";
const authTitles: Record<AuthView, string> = {
  entrar: "Entrar",
  criar: "Criar conta",
  esqueci: "Recuperar senha",
  recuperar: "Redefinir senha",
};

function Panel({
  title,
  children,
  back = "#perfil",
}: {
  title: string;
  children: ReactNode;
  back?: string;
}) {
  return (
    <section className="v2-profile-panel">
      {back && (
        <a className="v2-profile-back" href={back}>
          <ArrowLeft size={18} aria-hidden="true" /> Voltar
        </a>
      )}
      <h1>{title}</h1>
      {children}
    </section>
  );
}

function AuthForm({ view }: { view: AuthView }) {
  const { client, configured, loading, flow, signOut, clearRecovery, error } =
    useV2Account();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState("");
  const [success, setSuccess] = useState("");
  const reset = view === "recuperar";
  const needsPassword = view !== "esqueci";
  const ready = Boolean(client && !loading && (!reset || flow === "recovery"));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!client || busy || !ready) return;
    setBusy(true);
    setLocalError("");
    setSuccess("");
    try {
      switch (view) {
        case "criar": {
          const result = await client.auth.signUp({
            email: email.trim(),
            password,
            options: { emailRedirectTo: authRedirectTo("confirm") },
          });
          if (result.error) throw result.error;
          setPassword("");
          if (result.data.session) {
            window.location.hash = "#perfil";
          } else {
            setSuccess(
              "Confira seu e-mail para confirmar a conta. Depois, volte para entrar.",
            );
          }
          break;
        }
        case "esqueci": {
          const { error: failure } = await client.auth.resetPasswordForEmail(
            email.trim(),
            { redirectTo: authRedirectTo("recover") },
          );
          if (failure) throw failure;
          setSuccess(
            "Se houver uma conta para esse endereço, você receberá um link para redefinir a senha.",
          );
          break;
        }
        case "recuperar": {
          const { error: failure } = await client.auth.updateUser({ password });
          if (failure) throw failure;
          setPassword("");
          clearRecovery();
          window.location.hash = "#perfil";
          break;
        }
        case "entrar": {
          const { error: failure } = await client.auth.signInWithPassword({
            email: email.trim(),
            password,
          });
          if (failure) throw failure;
          setPassword("");
          window.location.hash = "#perfil";
          break;
        }
      }
    } catch (failure) {
      setLocalError(publicAuthMessage(failure));
    } finally {
      setBusy(false);
    }
  }

  async function googleSignIn() {
    if (!client || busy) return;
    setBusy(true);
    setLocalError("");
    try {
      const { error: failure } = await client.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: authRedirectTo("login") },
      });
      if (failure) throw failure;
    } catch (failure) {
      setLocalError(publicAuthMessage(failure));
      setBusy(false);
    }
  }

  async function keepAsVisitor() {
    if (flow === "recovery") {
      try {
        await signOut();
      } catch {
        /* The recovery session remains gated. */
      }
    }
    window.location.hash = "#inicio";
  }

  return (
    <Panel title={authTitles[view]}>
      <div className="v2-profile-logo">
        <img src="/icon.svg" width="42" height="42" alt="" />
        <strong>CTI Conecta</strong>
      </div>
      {!configured && (
        <p className="v2-profile-notice">
          As contas ficam disponíveis após a configuração do serviço de
          autenticação. Os estudos, as escalas e a PCR estão disponíveis no modo
          visitante.
        </p>
      )}
      {configured && loading && (
        <p role="status">Carregando o acesso à conta…</p>
      )}
      {configured && reset && flow !== "recovery" && !loading && (
        <p className="v2-profile-notice">
          Abra o link de recuperação no navegador em que solicitou a
          redefinição. <a href="#perfil?view=esqueci">Solicitar um novo link</a>
        </p>
      )}
      {ready && (
        <form className="v2-profile-form" onSubmit={submit}>
          {!reset && (
            <label>
              E-mail
              <input
                required
                type="email"
                value={email}
                maxLength={254}
                autoComplete="email"
                onChange={(event) => setEmail(event.currentTarget.value)}
              />
            </label>
          )}
          {needsPassword && (
            <div className="v2-profile-password">
              <label>
                {reset ? "Nova senha" : "Senha"}
                <input
                  required
                  type={visible ? "text" : "password"}
                  minLength={view === "entrar" ? 1 : 8}
                  maxLength={128}
                  value={password}
                  autoComplete={
                    view === "entrar" ? "current-password" : "new-password"
                  }
                  onChange={(event) => setPassword(event.currentTarget.value)}
                />
              </label>
              <button
                type="button"
                className="secondary"
                onClick={() => setVisible(!visible)}
                aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
              >
                {visible ? (
                  <EyeOff size={20} aria-hidden="true" />
                ) : (
                  <Eye size={20} aria-hidden="true" />
                )}
              </button>
            </div>
          )}
          {view === "criar" && (
            <p>
              Ao criar conta, confira os{" "}
              <a href="#perfil?view=termos">termos de uso</a> e a{" "}
              <a href="#perfil?view=privacidade">política de privacidade</a>.
            </p>
          )}
          <button className="button" type="submit" disabled={busy}>
            {busy
              ? "Aguarde…"
              : view === "esqueci"
                ? "Enviar link"
                : reset
                  ? "Salvar nova senha"
                  : authTitles[view]}
          </button>
        </form>
      )}
      {(localError || error) && (
        <p className="v2-profile-error" role="alert">
          {localError || error}
        </p>
      )}
      {success && (
        <p className="v2-profile-notice" role="status">
          {success}
        </p>
      )}
      <div className="v2-profile-actions">
        {configured && view === "entrar" && (
          <a className="secondary" href="#perfil?view=criar">
            Criar conta
          </a>
        )}
        {ready && googleEnabled && view === "entrar" && (
          <button
            className="secondary"
            type="button"
            onClick={() => void googleSignIn()}
            disabled={busy}
          >
            Entrar com Google
          </button>
        )}
        {configured && view === "entrar" && (
          <a href="#perfil?view=esqueci">Esqueci minha senha</a>
        )}
        {view !== "entrar" && (
          <a href="#perfil?view=entrar">Voltar para entrar</a>
        )}
        <button
          className="secondary"
          type="button"
          onClick={() => void keepAsVisitor()}
        >
          Continuar sem cadastro
        </button>
      </div>
      <PolicyLinks />
    </Panel>
  );
}

function PolicyLinks() {
  return (
    <nav className="v2-profile-policy" aria-label="Informações sobre a conta">
      <a href="#perfil?view=privacidade">Privacidade</a>
      <a href="#perfil?view=termos">Termos de uso</a>
    </nav>
  );
}

function Policy({ terms }: { terms: boolean }) {
  return terms ? (
    <Panel title="Termos de uso">
      <p>
        O CTI Conecta oferece material educacional. Siga a legislação
        profissional, os protocolos validados e a supervisão aplicável ao
        atendimento. A evolução e as conquistas refletem atividades de estudo.
      </p>
      <p>
        Use a conta para seus estudos e publique apenas materiais cuja posse e
        uso estejam autorizados. Mantenha suas credenciais em sigilo.
      </p>
      <h2>Informações vedadas</h2>
      <p>
        Use apenas exemplos fictícios e resumos próprios. Prontuários, registros
        assistenciais, prescrições ou fotos identificáveis e documentos
        hospitalares confidenciais são vedados.
      </p>
      <PolicyLinks />
    </Panel>
  ) : (
    <Panel title="Política de privacidade">
      <h2>Dados e finalidade</h2>
      <p>
        A conta utiliza e-mail e identificador para autenticação. O perfil
        opcional, o histórico, as metas, os arquivos e as anotações servem à
        organização e à sincronização dos estudos. Compartilhe somente materiais
        cujo armazenamento esteja autorizado. A foto de perfil usa uma imagem
        da sua biblioteca privada.
      </p>
      <h2>Modo visitante e armazenamento</h2>
      <p>
        O modo visitante mantém preferências e estudo no dispositivo. Ao
        escolher entrar, os dados da conta ficam associados ao seu identificador
        e são protegidos por regras individuais de acesso. A adoção dos dados do
        visitante exige consentimento.
      </p>
      <p>
        O aplicativo usa Cloudflare para hospedagem e Supabase para autenticação
        e sincronização quando configurado. O login com Google usa o provedor
        escolhido; a troca de informações segue o fluxo de autenticação dessa
        conta.
      </p>
      <h2>Retenção e seus controles</h2>
      <p>
        A conta mantém seus dados para oferecer a biblioteca e o histórico
        enquanto estiver ativa. Você pode exportar seus dados, excluir a conta e
        limpar as cópias locais. Arquivos pessoais se baixam na biblioteca.
        Backups do provedor seguem os prazos configurados pelo responsável pela
        operação.
      </p>
      <p>
        As avaliações das escalas acontecem temporariamente durante o uso. Use
        notas educacionais sem dados identificáveis de pacientes.
      </p>
      <a href="#projeto">Informações do projeto</a>
      <PolicyLinks />
    </Panel>
  );
}

function ProfileForm({ profile }: { profile: V2ProfileInfo | null }) {
  const { saveProfile } = useV2Account();
  const [name, setName] = useState(profile?.name ?? "");
  const [interest, setInterest] = useState(profile?.interest ?? "");
  const [role, setRole] = useState<StudyRole | "">(profile?.role ?? "");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const changed =
    name.trim() !== (profile?.name ?? "") ||
    interest.trim() !== (profile?.interest ?? "") ||
    role !== (profile?.role ?? "");

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !changed) return;
    setBusy(true);
    setFailed(false);
    setMessage("");
    try {
      await saveProfile({ name, interest, role: role || null });
      setMessage("Perfil salvo.");
    } catch {
      setFailed(true);
      setMessage(
        "Não foi possível salvar o perfil. Confira a conexão e tente novamente.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="v2-profile-form" onSubmit={save}>
      <h2>Editar perfil</h2>
      <label>
        Nome
        <input
          value={name}
          maxLength={80}
          autoComplete="name"
          onChange={(event) => setName(event.currentTarget.value)}
        />
      </label>
      <label>
        Área de interesse profissional
        <input
          value={interest}
          maxLength={120}
          onChange={(event) => setInterest(event.currentTarget.value)}
        />
      </label>
      <label>
        Perfil profissional opcional
        <select
          value={role}
          onChange={(event) =>
            setRole(event.currentTarget.value as StudyRole | "")
          }
        >
          <option value="">Selecione</option>
          {Object.entries(studyRoles).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <p>
        A escolha personaliza os estudos. As atribuições profissionais seguem a
        formação e as normas aplicáveis.
      </p>
      <button className="button" type="submit" disabled={busy || !changed}>
        {busy ? "Salvando…" : "Salvar perfil"}
      </button>
      {message && (
        <p
          role={failed ? "alert" : "status"}
          className={failed ? "v2-profile-error" : "v2-profile-notice"}
        >
          {message}
        </p>
      )}
    </form>
  );
}

function SettingsPanel({
  theme = "system",
  onTheme,
  onClearLocal,
}: ProfileProps) {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function clear() {
    if (busy || !onClearLocal) return;
    setBusy(true);
    try {
      await onClearLocal();
      setMessage("Os dados de estudo locais foram limpos.");
      setConfirming(false);
    } catch {
      setMessage("Não foi possível limpar os dados locais.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Panel title="Configurações">
      {onTheme && (
        <label className="v2-profile-form">
          Tema visual
          <select
            value={theme}
            onChange={(event) =>
              onTheme(event.currentTarget.value as V2ThemePreference)
            }
          >
            <option value="system">Automático</option>
            <option value="light">Claro</option>
            <option value="dark">Escuro</option>
          </select>
        </label>
      )}
      {onClearLocal && (
        <>
          <h2>Dados neste dispositivo</h2>
          <p>
            A limpeza remove o progresso armazenado neste dispositivo. Dados já
            sincronizados com a conta podem ser recuperados ao sincronizar
            novamente.
          </p>
          {confirming ? (
            <div className="v2-profile-actions">
              <button
                className="button"
                type="button"
                disabled={busy}
                onClick={() => void clear()}
              >
                {busy ? "Limpando…" : "Confirmar limpeza"}
              </button>
              <button
                className="secondary"
                type="button"
                disabled={busy}
                onClick={() => setConfirming(false)}
              >
                Cancelar
              </button>
            </div>
          ) : (
            <button
              className="secondary"
              type="button"
              onClick={() => {
                setMessage("");
                setConfirming(true);
              }}
            >
              Limpar dados locais
            </button>
          )}
        </>
      )}
      {message && <p role="status">{message}</p>}
      <PolicyLinks />
    </Panel>
  );
}

function AccountActions({
  remove,
  onClearLocal,
  onDeleted,
}: {
  remove: boolean;
  onClearLocal?: ProfileProps["onClearLocal"];
  onDeleted: (message: string) => void;
}) {
  const { client, user, signOut } = useV2Account();
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [failure, setFailure] = useState(false);
  const [request, setRequest] = useState<AbortController>();

  useEffect(() => () => request?.abort(), [request]);

  async function submit() {
    if (!client || !user || busy || (remove && confirmation !== "EXCLUIR"))
      return;
    setBusy(true);
    setFailure(false);
    setMessage("");
    const controller = new AbortController();
    setRequest(controller);
    try {
      if (remove) {
        const { data, error } = await client.functions.invoke<{
          deleted?: boolean;
        }>("delete-account", {
          body: { confirmation },
          signal: controller.signal,
        });
        if (error) throw error;
        if (!data?.deleted) throw new Error("Deletion was not confirmed");
        const cleanup = await Promise.allSettled([
          Promise.resolve().then(() => onClearLocal?.()),
        ]);
        const logout = await Promise.allSettled([signOut()]);
        onDeleted(
          [...cleanup, ...logout].some((step) => step.status === "rejected")
            ? "Conta excluída. Use as configurações do dispositivo para remover os dados locais restantes."
            : "Conta excluída e sessão encerrada.",
        );
      } else {
        const data = await accountExport(client, user, controller.signal);
        if (controller.signal.aborted) return;
        downloadAccountExport(data);
        setMessage("Exportação preparada.");
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      setFailure(true);
      setMessage(
        remove
          ? await accountDeletionMessage(error)
          : "Não foi possível exportar os dados. Confira a conexão e tente novamente.",
      );
    } finally {
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  const title = remove ? "Excluir conta" : "Exportar dados";
  return (
    <Panel title={title}>
      {!user ? (
        <a className="button" href="#perfil?view=entrar">
          Entre na sua conta
        </a>
      ) : remove ? (
        <form
          className="v2-profile-form"
          onSubmit={(event) => {
            event.preventDefault();
            void submit();
          }}
        >
          <p>
            A exclusão da conta e de seus arquivos, anotações, favoritos e
            progresso sincronizados é permanente. Entre novamente na conta se
            sua sessão tiver mais de dez minutos.
          </p>
          <label>
            Digite EXCLUIR para confirmar
            <input
              required
              autoComplete="off"
              value={confirmation}
              maxLength={7}
              onChange={(event) => setConfirmation(event.currentTarget.value)}
            />
          </label>
          <button
            className="button"
            type="submit"
            disabled={busy || confirmation !== "EXCLUIR"}
          >
            {busy ? "Excluindo…" : "Excluir minha conta"}
          </button>
        </form>
      ) : (
        <>
          <p>
            Baixe um JSON com seus dados de perfil, estudo e os metadados da
            biblioteca. Os documentos originais estão disponíveis para download
            em Arquivos.
          </p>
          <div className="v2-profile-actions">
            <button
              className="button"
              type="button"
              disabled={busy}
              onClick={() => void submit()}
            >
              {busy ? "Preparando…" : "Exportar em JSON"}
            </button>
            <a className="secondary" href="#arquivos">
              Abrir arquivos
            </a>
          </div>
        </>
      )}
      {message && <p role={failure ? "alert" : "status"}>{message}</p>}
    </Panel>
  );
}

const profileLinks = [
  ["Minha evolução", "#evolucao", Target],
  ["Minhas metas", "#evolucao?view=metas", Target],
  ["Meus favoritos", "#favoritos", Bookmark],
  ["Histórico de estudos", "#evolucao?view=historico", BookOpen],
  ["Minhas anotações", "#evolucao?view=anotacoes", BookOpen],
  ["Notificações e avisos", "#evolucao?view=avisos", Bell],
  ["Gerenciar armazenamento", "#arquivos", Folder],
  ["Configurações", "#perfil?view=configuracoes", Settings],
  ["Privacidade", "#perfil?view=privacidade", Shield],
] as const;

function ProfileHome({ syncStatus }: Pick<ProfileProps, "syncStatus">) {
  const {
    client, user, profile, configured, loading, profileLoading, signOut, error,
  } = useV2Account();
  const [failure, setFailure] = useState("");
  const [busy, setBusy] = useState(false);

  async function leave() {
    if (busy) return;
    setBusy(true);
    setFailure("");
    try {
      await signOut();
    } catch {
      setFailure(
        "Não foi possível encerrar a sessão. Confira a conexão e tente novamente.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <Panel title="Perfil" back="#inicio">
      <header className="v2-profile-identity">
        <ProfileAvatar
          key={user?.id ?? "visitante"}
          session={client && user ? { client, userId: user.id } : undefined}
        />
        <div>
          <strong>
            {profile?.name || (user ? "Conta CTI Conecta" : "Visitante")}
          </strong>
          <p>{user ? user.email : "Estudos neste dispositivo"}</p>
        </div>
      </header>
      {loading && <p role="status">Carregando a conta…</p>}
      {(error || failure) && (
        <p role="alert" className="v2-profile-error">
          {failure || error}
        </p>
      )}
      {user && (
        <dl className="v2-profile-meta">
          <div>
            <dt>Data de cadastro</dt>
            <dd>
              {new Intl.DateTimeFormat("pt-BR", { dateStyle: "medium" }).format(
                new Date(user.created_at),
              )}
            </dd>
          </div>
          <div>
            <dt>Sincronização</dt>
            <dd>{syncStatus ?? "Aguardando sincronização"}</dd>
          </div>
        </dl>
      )}
      {!user && !loading && (
        <p className="v2-profile-notice">
          {configured
            ? "Entre para sincronizar a sua evolução e acessar a biblioteca pessoal."
            : "O serviço de contas está pendente de configuração. Continue estudando como visitante."}
        </p>
      )}
      {!user && (
        <div className="v2-profile-actions">
          <a className="button" href="#perfil?view=entrar">
            Entrar
          </a>
          {configured && (
            <a className="secondary" href="#perfil?view=criar">
              Criar conta
            </a>
          )}
        </div>
      )}
      <nav className="v2-profile-links" aria-label="Opções do perfil">
        {user && (
          <a href="#perfil?view=foto">
            <UserRound size={19} aria-hidden="true" /> Foto de perfil
          </a>
        )}
        {profileLinks.map(([label, href, Icon]) => (
          <a key={href} href={href}>
            <Icon size={19} aria-hidden="true" />
            {label}
          </a>
        ))}
        {user && (
          <a href="#perfil?view=exportar">
            <Download size={19} aria-hidden="true" />
            Exportar dados
          </a>
        )}
        {user && (
          <a href="#perfil?view=excluir">
            <Trash2 size={19} aria-hidden="true" />
            Excluir conta
          </a>
        )}
      </nav>
      {user && profileLoading && (
        <p role="status">Carregando os dados do perfil…</p>
      )}
      {user && !profileLoading && (
        <ProfileForm key={user.id} profile={profile} />
      )}
      {user && (
        <button
          className="secondary"
          type="button"
          disabled={busy}
          onClick={() => void leave()}
        >
          <LogOut size={19} aria-hidden="true" />
          {busy ? "Encerrando sessão…" : "Sair"}
        </button>
      )}
      <PolicyLinks />
    </Panel>
  );
}

export function V2Profile(props: ProfileProps = {}) {
  const { client, flow, loading, user } = useV2Account();
  const [deletedMessage, setDeletedMessage] = useState("");
  const view = props.view;
  useEffect(() => {
    if (view !== "excluir") setDeletedMessage("");
  }, [view]);
  if (view === "privacidade" || view === "termos")
    return <Policy terms={view === "termos"} />;
  if (flow === "recovery") return <AuthForm key="recuperar" view="recuperar" />;
  if (view && Object.hasOwn(authTitles, view))
    return <AuthForm key={view} view={view as AuthView} />;
  if (view === "foto")
    return (
      <Panel title="Foto de perfil">
        {user && client ? (
          <ProfilePhotoSettings key={user.id} client={client} userId={user.id} />
        ) : loading ? (
          <p role="status">Carregando a conta…</p>
        ) : (
          <a href="#perfil?view=entrar">Entre para escolher uma foto</a>
        )}
      </Panel>
    );
  if (view === "configuracoes") return <SettingsPanel {...props} />;
  if (view === "excluir" && deletedMessage)
    return (
      <Panel title="Excluir conta">
        <p role="status">{deletedMessage}</p>
      </Panel>
    );
  if (view === "exportar" || view === "excluir")
    return (
      <AccountActions
        key={`${user?.id ?? "visitor"}-${view}`}
        remove={view === "excluir"}
        onClearLocal={props.onClearLocal}
        onDeleted={setDeletedMessage}
      />
    );
  return <ProfileHome syncStatus={props.syncStatus} />;
}

export default V2Profile;
