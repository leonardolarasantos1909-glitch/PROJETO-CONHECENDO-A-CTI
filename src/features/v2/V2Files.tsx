import {
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  Folder as FolderIcon,
  FolderPlus,
  Heart,
  Link2,
  LockKeyhole,
  Pencil,
  RefreshCcw,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { useV2Account } from "./account";
import {
  acceptedFileExtensions,
  folderTrail,
  libraryName,
  libraryQuota,
  matchesLibraryText,
  openLibraryFile,
  readLibraryFiles,
  readLibraryFolders,
  removeLibraryFile,
  safeExternalLink,
  saveLibraryUpload,
  type Folder,
  type LibraryFile,
} from "./private-library";
import "./v2-files.css";

const suggestedFolders = [
  "Farmacologia",
  "CTI Adulto",
  "CTI Neuro",
  "CTI Cardio",
  "Hemodiálise",
  "Cursos e certificados",
  "Resumos pessoais",
];
const fileLabels = {
  upload: "Arquivo",
  link: "Link externo",
  note: "Anotação",
} as const;
const listPageSize = 24;
type EntryKind = LibraryFile["kind"] | "folder";
type LibraryData = { folders: Folder[]; files: LibraryFile[] };
type EntryDraft = {
  type: EntryKind;
  id?: string;
  updatedAt?: string;
  name: string;
  parent: string;
  category: string;
  content: string;
  upload?: File;
};
type LibraryAction = (operation: () => Promise<void>, notice: string) => void;

const privacyText =
  "Envie apenas materiais educacionais autorizados. Prontuários, prescrições, fotos assistenciais identificáveis, dados de pacientes e documentos institucionais confidenciais devem ficar fora do CTI Conecta.";

function formatBytes(bytes: number) {
  if (bytes === 0) return "0 B";
  if (bytes < 1024) return `${bytes.toLocaleString("pt-BR")} B`;
  const unit = bytes >= 1024 * 1024 ? "MiB" : "KiB";
  return `${(bytes / (unit === "MiB" ? 1024 * 1024 : 1024)).toLocaleString("pt-BR", { maximumFractionDigits: 2 })} ${unit}`;
}

function validContent(draft: EntryDraft) {
  if (draft.type === "link") {
    const url = safeExternalLink(draft.content);
    if (!url)
      throw new Error(
        "Informe um endereço http:// ou https:// sem credenciais na URL.",
      );
    return url;
  }
  if (draft.type === "note") {
    const note = draft.content.trim();
    if (!note) throw new Error("Escreva o texto da anotação educacional.");
    return note;
  }
  return null;
}

function EntryForm({
  draft,
  folders,
  busy,
  onDraft,
  onSave,
  onCancel,
}: {
  draft: EntryDraft;
  folders: Folder[];
  busy: boolean;
  onDraft: (draft: EntryDraft) => void;
  onSave: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
}) {
  const { id, type } = draft;
  const firstField = useRef<HTMLInputElement>(null);
  useEffect(() => firstField.current?.focus(), []);
  const isFolder = type === "folder";
  const destinations = folders.filter(
    (folder) =>
      !isFolder ||
      !id ||
      !folderTrail(folders, folder.id).some((parent) => parent.id === id),
  );
  return (
    <form
      className="v2files-card v2files-form"
      aria-label={id ? "Editar material" : "Adicionar material"}
      onSubmit={onSave}
    >
      <h3>
        {id ? "Editar" : "Adicionar"}{" "}
        {isFolder ? "pasta" : fileLabels[type].toLowerCase()}
      </h3>
      <label>
        Nome
        <input
          ref={firstField}
          required
          maxLength={120}
          value={draft.name}
          onChange={(event) =>
            onDraft({ ...draft, name: event.currentTarget.value })
          }
        />
      </label>
      <label>
        Pasta de destino
        <select
          value={draft.parent}
          onChange={(event) =>
            onDraft({ ...draft, parent: event.currentTarget.value })
          }
        >
          <option value="">Meus arquivos</option>
          {destinations.map((folder) => (
            <option key={folder.id} value={folder.id}>
              {folderTrail(folders, folder.id)
                .map(({ name }) => name)
                .join(" / ")}
            </option>
          ))}
        </select>
      </label>
      {!isFolder && (
        <label>
          Categoria opcional
          <input
            maxLength={60}
            value={draft.category}
            onChange={(event) =>
              onDraft({ ...draft, category: event.currentTarget.value })
            }
          />
        </label>
      )}
      {type === "upload" && !id && (
        <>
          <label>
            Selecionar arquivo
            <input
              type="file"
              required
              accept={acceptedFileExtensions}
              onChange={(event) => {
                const upload = event.currentTarget.files?.[0];
                onDraft({
                  ...draft,
                  upload,
                  name: draft.name || upload?.name.slice(0, 120) || "",
                });
              }}
            />
          </label>
          <p className="v2files-muted">
            PDF, JPEG, PNG, WebP ou texto UTF-8. Limite de 10 MiB por arquivo.
          </p>
        </>
      )}
      {type === "link" && (
        <label>
          Endereço do material
          <input
            type="url"
            required
            maxLength={2048}
            value={draft.content}
            onChange={(event) =>
              onDraft({ ...draft, content: event.currentTarget.value })
            }
          />
        </label>
      )}
      {type === "note" && (
        <label>
          Anotação educacional
          <textarea
            required
            maxLength={8000}
            rows={7}
            value={draft.content}
            onChange={(event) =>
              onDraft({ ...draft, content: event.currentTarget.value })
            }
          />
        </label>
      )}
      <p className="v2files-muted">{privacyText}</p>
      <div className="v2files-actions">
        <button className="button" disabled={busy}>
          Salvar {isFolder ? "pasta" : "material"}
        </button>
        <button className="secondary" type="button" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

function PrivatePreview({ children }: { children: ReactNode }) {
  return <div className="v2files-preview">{children}</div>;
}

function FileDetails({
  client,
  userId,
  file,
  busy,
  onEdit,
  onFavorite,
  onDelete,
}: {
  client: SupabaseClient;
  userId: string;
  file: LibraryFile;
  busy: boolean;
  onEdit: () => void;
  onFavorite: () => void;
  onDelete: () => void;
}) {
  const [prepared, setPrepared] = useState<{
    url: string;
    download: boolean;
  }>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const external =
    file.kind === "link" && file.content
      ? safeExternalLink(file.content)
      : null;

  useEffect(() => {
    if (!prepared) return;
    const timeout = window.setTimeout(() => setPrepared(undefined), 55000);
    return () => window.clearTimeout(timeout);
  }, [prepared]);

  async function prepare(download: boolean) {
    setLoading(true);
    setError("");
    setPrepared(undefined);
    try {
      setPrepared({
        url: await openLibraryFile(client, userId, file, download),
        download,
      });
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Não foi possível abrir o material.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <article
      className="v2files-card v2files-detail"
      aria-label="Detalhes do material"
    >
      <h3>{file.name}</h3>
      <p className="v2files-muted">
        {fileLabels[file.kind]}
        {file.category && ` · ${file.category}`}
        {file.kind === "upload" && ` · ${formatBytes(file.bytes)}`}
      </p>
      {file.kind === "note" && <p className="v2files-note">{file.content}</p>}
      <div className="v2files-actions">
        {external && (
          <a
            className="button"
            href={external}
            target="_blank"
            rel="noopener noreferrer"
          >
            Abrir link <ExternalLink size={16} aria-hidden="true" />
          </a>
        )}
        {file.kind === "upload" && (
          <>
            <button
              className="secondary"
              type="button"
              disabled={loading || busy}
              onClick={() => void prepare(false)}
            >
              Visualizar
            </button>
            <button
              className="secondary"
              type="button"
              disabled={loading || busy}
              onClick={() => void prepare(true)}
            >
              <Download size={16} aria-hidden="true" /> Baixar
            </button>
          </>
        )}
        <button
          className="secondary"
          type="button"
          disabled={busy}
          onClick={onEdit}
        >
          <Pencil size={16} aria-hidden="true" /> Renomear ou mover
        </button>
        <button
          className="secondary"
          type="button"
          disabled={busy}
          aria-pressed={file.favorite}
          onClick={onFavorite}
        >
          <Heart size={16} aria-hidden="true" />{" "}
          {file.favorite ? "Remover dos favoritos" : "Favoritar"}
        </button>
        <button
          className="secondary"
          type="button"
          disabled={busy}
          onClick={onDelete}
        >
          <Trash2 size={16} aria-hidden="true" /> Excluir material
        </button>
      </div>
      {loading && <p role="status">Preparando acesso ao material…</p>}
      {error && <p role="alert">{error}</p>}
      {prepared && (
        <PrivatePreview>
          {file.media_type?.startsWith("image/") && !prepared.download && (
            <img
              src={prepared.url}
              alt={`Visualização de ${file.name}`}
              referrerPolicy="no-referrer"
            />
          )}
          <a
            className="button"
            href={prepared.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              if (prepared.download) setPrepared(undefined);
            }}
          >
            {prepared.download
              ? "Salvar arquivo"
              : "Abrir visualização em outra aba"}
          </a>
          <p className="v2files-muted">
            O endereço dessa visualização expira em 1 minuto.
          </p>
        </PrivatePreview>
      )}
    </article>
  );
}

function FolderLabel({
  folder,
  folders,
}: {
  folder: Folder;
  folders: Folder[];
}) {
  const trail = folderTrail(folders, folder.parent_id);
  return (
    <>
      <FolderIcon size={20} aria-hidden="true" />
      <span>
        <strong>{folder.name}</strong>
        {trail.length > 0 && (
          <small>{trail.map(({ name }) => name).join(" / ")}</small>
        )}
      </span>
    </>
  );
}

function PrivateLibrary({
  client,
  userId,
  query,
  initialItem,
}: {
  client: SupabaseClient;
  userId: string;
  query?: string;
  initialItem?: string;
}) {
  const [data, setData] = useState<LibraryData>();
  const [folderId, setFolderId] = useState<string | null>(null);
  const [search, setSearch] = useState(query ?? "");
  const [sort, setSort] = useState("nome");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(listPageSize);
  const [activeId, setActiveId] = useState(initialItem);
  const [draft, setDraft] = useState<EntryDraft>();
  const [removal, setRemoval] = useState<{
    type: "folder" | "file";
    id: string;
    name: string;
  }>();
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [failure, setFailure] = useState("");
  const inFlight = useRef(false);
  const latestRead = useRef(0);
  const active = data?.files.find(({ id }) => id === activeId);
  const used = data?.files.reduce((sum, file) => sum + file.bytes, 0) ?? 0;

  const refresh = useCallback(async () => {
    const sequence = ++latestRead.current;
    setLoading(true);
    setFailure("");
    try {
      const [folders, files] = await Promise.all([
        readLibraryFolders(client, userId),
        readLibraryFiles(client, userId),
      ]);
      if (latestRead.current === sequence) setData({ folders, files });
    } catch {
      if (latestRead.current === sequence)
        setFailure(
          "Não foi possível carregar a biblioteca privada. Confira a conexão e tente novamente.",
        );
    } finally {
      if (latestRead.current === sequence) setLoading(false);
    }
  }, [client, userId]);

  useEffect(() => {
    void refresh();
    function resume() {
      if (!inFlight.current) void refresh();
    }
    function resumeVisible() {
      if (document.visibilityState === "visible") resume();
    }
    window.addEventListener("online", resume);
    document.addEventListener("visibilitychange", resumeVisible);
    return () => {
      latestRead.current++;
      window.removeEventListener("online", resume);
      document.removeEventListener("visibilitychange", resumeVisible);
    };
  }, [refresh]);

  useEffect(() => {
    setSearch(query ?? "");
  }, [query]);
  useEffect(() => {
    setVisibleCount(listPageSize);
  }, [search, sort, folderId, favoritesOnly]);
  useEffect(() => {
    setActiveId(initialItem);
  }, [initialItem]);

  const perform: LibraryAction = (operation, notice) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setFailure("");
    setStatus("");
    void operation()
      .then(async () => {
        setStatus(notice);
        await refresh();
      })
      .catch((reason: unknown) => {
        setFailure(
          reason instanceof Error
            ? reason.message
            : "A ação não foi concluída. Tente novamente.",
        );
      })
      .finally(() => {
        inFlight.current = false;
        setBusy(false);
      });
  };

  function start(type: EntryKind, name = "") {
    setDraft({ type, name, parent: folderId ?? "", category: "", content: "" });
    setRemoval(undefined);
  }

  function openFolder(id: string | null) {
    setFolderId(id);
    setSearch("");
    setActiveId(undefined);
    setDraft(undefined);
    setRemoval(undefined);
  }

  function editFolder(folder: Folder) {
    setDraft({
      id: folder.id,
      updatedAt: folder.updated_at,
      type: "folder",
      name: folder.name,
      parent: folder.parent_id ?? "",
      category: "",
      content: "",
    });
    setRemoval(undefined);
  }

  function editFile(file: LibraryFile) {
    setDraft({
      id: file.id,
      updatedAt: file.updated_at,
      type: file.kind,
      name: file.name,
      parent: file.folder_id ?? "",
      category: file.category ?? "",
      content: file.content ?? "",
    });
    setRemoval(undefined);
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft) return;
    perform(
      async () => {
        const name = libraryName(draft.name);
        const parent = draft.parent || null;
        if (draft.type === "folder") {
          const clientFolders = client.from("folders");
          const result = draft.id && draft.updatedAt
            ? await clientFolders
                .update({ name, parent_id: parent })
                .eq("id", draft.id)
                .eq("user_id", userId)
                .eq("updated_at", draft.updatedAt)
                .select("id")
                .maybeSingle()
            : await clientFolders.insert({
                user_id: userId,
                name,
                parent_id: parent,
              });
          if (result.error)
            throw new Error(
              "Não foi possível salvar a pasta. Verifique o destino e o limite de pastas.",
            );
          if (draft.id && !result.data) throw new Error("Esta pasta mudou em outro dispositivo. Atualize a lista e revise a edição.");
        } else {
          const category = draft.category.trim() || null;
          if (draft.id && draft.updatedAt) {
            const content = validContent(draft);
            const result = await client
              .from("files")
              .update({ name, category, folder_id: parent, content })
              .eq("id", draft.id)
              .eq("user_id", userId)
              .eq("updated_at", draft.updatedAt)
              .select("id")
              .maybeSingle();
            if (result.error)
              throw new Error(
                "Não foi possível atualizar o material. Atualize a lista e tente novamente.",
              );
            if (!result.data) throw new Error("Este material mudou em outro dispositivo. Atualize a lista e revise a edição.");
          } else if (draft.type === "upload") {
            if (!draft.upload)
              throw new Error("Selecione um arquivo para enviar.");
            await saveLibraryUpload(
              client,
              userId,
              parent,
              draft.upload,
              name,
              category,
              used,
            );
          } else {
            const result = await client.from("files").insert({
              user_id: userId,
              name,
              category,
              folder_id: parent,
              kind: draft.type,
              content: validContent(draft),
            });
            if (result.error)
              throw new Error(
                "Não foi possível salvar o material. Confira a conexão e o limite de entradas.",
              );
          }
        }
        setDraft(undefined);
      },
      draft.type === "folder" ? "Pasta salva." : "Material salvo.",
    );
  }

  function remove() {
    if (!removal || !data) return;
    perform(
      async () => {
        if (removal.type === "folder") {
          if (
            data.folders.some(({ parent_id }) => parent_id === removal.id) ||
            data.files.some(({ folder_id }) => folder_id === removal.id)
          ) {
            throw new Error(
              "Mova os materiais e subpastas antes de excluir esta pasta.",
            );
          }
          const { error } = await client
            .from("folders")
            .delete()
            .eq("id", removal.id)
            .eq("user_id", userId);
          if (error)
            throw new Error(
              "Não foi possível excluir a pasta. Confirme se ela está vazia.",
            );
          if (folderId === removal.id) setFolderId(null);
        } else {
          const file = data.files.find(({ id }) => id === removal.id);
          if (file) await removeLibraryFile(client, userId, file);
          if (activeId === removal.id) setActiveId(undefined);
        }
        setRemoval(undefined);
      },
      removal.type === "folder" ? "Pasta excluída." : "Material excluído.",
    );
  }

  const folders = data?.folders ?? [];
  const trail = folderTrail(folders, folderId);
  const currentFolder = trail.at(-1);
  const searching = Boolean(search.trim());
  const visibleFolders = folders
    .filter((folder) =>
      searching
        ? matchesLibraryText(search, folder.name)
        : folder.parent_id === (currentFolder?.id ?? null),
    )
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  const visibleFiles = (data?.files ?? [])
    .filter(
      (file) =>
        (searching ||
          favoritesOnly ||
          file.folder_id === (currentFolder?.id ?? null)) &&
        (!favoritesOnly || file.favorite) &&
        matchesLibraryText(
          search,
          file.name,
          file.category,
          file.kind === "note" ? file.content : null,
        ),
    )
    .sort((a, b) =>
      sort === "data"
        ? b.updated_at.localeCompare(a.updated_at)
        : sort === "categoria"
          ? (a.category ?? "").localeCompare(b.category ?? "", "pt-BR") ||
            a.name.localeCompare(b.name, "pt-BR")
          : a.name.localeCompare(b.name, "pt-BR"),
    );

  return (
    <div className="v2files-private">
      <div className="v2files-storage v2files-card">
        <div>
          <h3>Espaço utilizado</h3>
          <p>
            {formatBytes(used)} de {formatBytes(libraryQuota)}
          </p>
        </div>
        <progress
          value={used}
          max={libraryQuota}
          aria-label="Espaço utilizado"
        />
        <button
          className="secondary"
          type="button"
          disabled={loading || busy}
          onClick={() => void refresh()}
        >
          <RefreshCcw size={16} aria-hidden="true" /> Atualizar lista
        </button>
      </div>
      <div className="v2files-actions" aria-label="Adicionar materiais">
        <button
          className="button"
          type="button"
          disabled={busy || !data}
          onClick={() => start("upload")}
        >
          <Upload size={17} aria-hidden="true" /> Enviar arquivo
        </button>
        <button
          className="secondary"
          type="button"
          disabled={busy || !data}
          onClick={() => start("folder")}
        >
          <FolderPlus size={17} aria-hidden="true" /> Nova pasta
        </button>
        <button
          className="secondary"
          type="button"
          disabled={busy || !data}
          onClick={() => start("link")}
        >
          <Link2 size={17} aria-hidden="true" /> Adicionar link
        </button>
        <button
          className="secondary"
          type="button"
          disabled={busy || !data}
          onClick={() => start("note")}
        >
          <FileText size={17} aria-hidden="true" /> Nova anotação
        </button>
      </div>
      {draft && (
        <EntryForm
          key={`${draft.type}-${draft.id ?? "new"}`}
          draft={draft}
          folders={folders}
          busy={busy}
          onDraft={setDraft}
          onSave={save}
          onCancel={() => setDraft(undefined)}
        />
      )}
      {status && <p role="status">{status}</p>}
      {failure && (
        <p role="alert" className="v2files-error">
          {failure}
        </p>
      )}
      {loading && <p role="status">Carregando biblioteca privada…</p>}
      {data && (
        <>
          <div className="v2files-card v2files-filters">
            <label>
              <Search size={16} aria-hidden="true" /> Buscar arquivos, pastas e
              categorias
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.currentTarget.value)}
              />
            </label>
            <label>
              Ordenar por
              <select
                value={sort}
                onChange={(event) => setSort(event.currentTarget.value)}
              >
                <option value="nome">Nome</option>
                <option value="data">Data de alteração</option>
                <option value="categoria">Categoria</option>
              </select>
            </label>
            <label className="v2files-checkbox">
              <input
                type="checkbox"
                checked={favoritesOnly}
                onChange={(event) =>
                  setFavoritesOnly(event.currentTarget.checked)
                }
              />{" "}
              Apenas favoritos
            </label>
          </div>
          <nav className="v2files-crumbs" aria-label="Pasta atual">
            <button
              type="button"
              className="secondary"
              aria-current={!currentFolder ? "page" : undefined}
              onClick={() => openFolder(null)}
            >
              Meus arquivos
            </button>
            {trail.map((folder) => (
              <button
                type="button"
                key={folder.id}
                className="secondary"
                aria-current={
                  folder.id === currentFolder?.id ? "page" : undefined
                }
                onClick={() => openFolder(folder.id)}
              >
                {folder.name}
              </button>
            ))}
          </nav>
          {currentFolder && (
            <div className="v2files-actions">
              <button
                type="button"
                className="secondary"
                disabled={busy}
                onClick={() => editFolder(currentFolder)}
              >
                <Pencil size={16} aria-hidden="true" /> Renomear ou mover pasta
              </button>
              <button
                type="button"
                className="secondary"
                disabled={busy}
                onClick={() =>
                  setRemoval({
                    type: "folder",
                    id: currentFolder.id,
                    name: currentFolder.name,
                  })
                }
              >
                <Trash2 size={16} aria-hidden="true" /> Excluir pasta
              </button>
            </div>
          )}
          {removal && (
            <div className="v2files-card" role="alert">
              <p>
                Confirme a exclusão de <strong>{removal.name}</strong>.
              </p>
              <div className="v2files-actions">
                <button
                  type="button"
                  className="button"
                  disabled={busy}
                  onClick={remove}
                >
                  Confirmar exclusão
                </button>
                <button
                  type="button"
                  className="secondary"
                  onClick={() => setRemoval(undefined)}
                >
                  Cancelar exclusão
                </button>
              </div>
            </div>
          )}
          {active && (
            <>
              <button
                className="secondary v2files-close"
                type="button"
                onClick={() => setActiveId(undefined)}
              >
                <X size={16} aria-hidden="true" /> Fechar detalhes
              </button>
              <FileDetails
                key={`${active.id}-${active.updated_at}`}
                client={client}
                userId={userId}
                file={active}
                busy={busy}
                onEdit={() => editFile(active)}
                onDelete={() =>
                  setRemoval({ type: "file", id: active.id, name: active.name })
                }
                onFavorite={() =>
                  perform(
                    async () => {
                      const { data, error } = await client
                        .from("files")
                        .update({ favorite: !active.favorite })
                        .eq("id", active.id)
                        .eq("user_id", userId)
                        .eq("updated_at", active.updated_at)
                        .select("id")
                        .maybeSingle();
                      if (error)
                        throw new Error(
                          "Não foi possível atualizar o favorito.",
                        );
                      if (!data) throw new Error("Este material mudou em outro dispositivo. Atualize a lista antes de alterar o favorito.");
                    },
                    active.favorite
                      ? "Material retirado dos favoritos."
                      : "Material favorito.",
                  )
                }
              />
            </>
          )}
          {!favoritesOnly && visibleFolders.length > 0 && (
            <ul className="v2files-list" aria-label="Pastas">
              {visibleFolders.slice(0, visibleCount).map((folder) => (
                <li key={folder.id}>
                  <button
                    type="button"
                    className="v2files-row"
                    onClick={() => openFolder(folder.id)}
                  >
                    <FolderLabel folder={folder} folders={folders} />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {visibleFiles.length > 0 && (
            <ul className="v2files-list" aria-label="Materiais">
              {visibleFiles.slice(0, visibleCount).map((file) => (
                <li key={file.id}>
                  <button
                    type="button"
                    className="v2files-row"
                    aria-pressed={file.id === activeId}
                    onClick={() => setActiveId(file.id)}
                  >
                    {file.kind === "link" ? (
                      <Link2 size={20} aria-hidden="true" />
                    ) : (
                      <FileText size={20} aria-hidden="true" />
                    )}
                    <span>
                      <strong>{file.name}</strong>
                      <small>
                        {file.category || fileLabels[file.kind]}
                        {file.kind === "upload"
                          ? ` · ${formatBytes(file.bytes)}`
                          : ""}
                      </small>
                    </span>
                    {file.favorite && <Heart size={16} aria-label="Favorito" />}
                  </button>
                </li>
              ))}
            </ul>
          )}
          {((!favoritesOnly && visibleFolders.length > visibleCount) ||
            visibleFiles.length > visibleCount) && (
            <button
              className="secondary"
              type="button"
              onClick={() => setVisibleCount((count) => count + listPageSize)}
            >
              Mostrar mais resultados
            </button>
          )}
          {!visibleFiles.length &&
            (!visibleFolders.length || favoritesOnly) && (
              <div className="v2files-card">
                <p>
                  {searching || favoritesOnly
                    ? "Nenhum material corresponde aos filtros escolhidos."
                    : "Esta pasta está vazia. Envie um arquivo, salve um link ou escreva uma anotação educacional."}
                </p>
              </div>
            )}
          {!folders.length && !searching && !favoritesOnly && (
            <details className="v2files-card">
              <summary>Sugestões de pastas</summary>
              <div className="v2files-actions">
                {suggestedFolders.map((name) => (
                  <button
                    type="button"
                    className="secondary"
                    key={name}
                    onClick={() => start("folder", name)}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </details>
          )}
        </>
      )}
    </div>
  );
}

export function V2Files({
  query,
  initialItem,
}: { query?: string; initialItem?: string } = {}) {
  const { client, user, loading, configured } = useV2Account();
  return (
    <section className="v2files" aria-labelledby="v2files-title">
      <header className="v2files-header">
        <LockKeyhole size={23} aria-hidden="true" />
        <div>
          <h1 className="page-title" id="v2files-title">
            Arquivos
          </h1>
          <p>Biblioteca pessoal</p>
        </div>
      </header>
      <div className="v2files-card v2files-notice">
        <p>{privacyText}</p>
        <a className="secondary" href="#biblioteca">
          <BookOpen size={16} aria-hidden="true" /> Biblioteca científica e
          apostilas
        </a>
      </div>
      {loading ? (
        <p role="status">Carregando conta…</p>
      ) : client && user ? (
        <PrivateLibrary
          key={user.id}
          client={client}
          userId={user.id}
          query={query}
          initialItem={initialItem}
        />
      ) : (
        <div className="v2files-card">
          <h2>Materiais privados da sua conta</h2>
          <p>
            {configured
              ? "Entre para acessar sua coleção de materiais educacionais em outros dispositivos."
              : "A biblioteca privada será habilitada quando a conexão com o serviço de contas for configurada. A biblioteca científica está disponível para visitantes."}
          </p>
          <a className="button" href="#perfil">
            {configured ? "Entrar na conta" : "Ver perfil e configuração"}
          </a>
        </div>
      )}
    </section>
  );
}
