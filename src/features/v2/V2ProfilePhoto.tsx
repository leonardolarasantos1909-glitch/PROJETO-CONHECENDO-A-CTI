import { UserRound } from "lucide-react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { useEffect, useState, type FormEvent } from "react";
import { libraryFileLimit, openLibraryFile } from "./private-library";

const imageTypes = ["image/jpeg", "image/png", "image/webp"];

async function readPhotoId(
  client: SupabaseClient,
  userId: string,
  signal: AbortSignal,
) {
  const { data, error } = await client
    .from("profiles")
    .select("avatar_file_id")
    .eq("id", userId)
    .abortSignal(signal)
    .maybeSingle();
  if (error) throw error;
  return typeof data?.avatar_file_id === "string" ? data.avatar_file_id : "";
}

async function readPrivateImage(
  client: SupabaseClient,
  userId: string,
  fileId: string,
  signal: AbortSignal,
) {
  const { data: file, error } = await client
    .from("files")
    .select("id,user_id,path,name,kind,media_type")
    .eq("id", fileId)
    .eq("user_id", userId)
    .eq("kind", "upload")
    .in("media_type", imageTypes)
    .abortSignal(signal)
    .maybeSingle();
  if (error) throw error;
  if (!file) return null;
  const signedUrl = await openLibraryFile(client, userId, file);
  const response = await fetch(signedUrl, {
    cache: "no-store",
    credentials: "omit",
    redirect: "error",
    referrerPolicy: "no-referrer",
    signal,
  });
  if (!response.ok) return null;
  const image = await response.blob();
  return image.type === file.media_type && image.size <= libraryFileLimit
    ? image
    : null;
}

type PhotoSession = { client: SupabaseClient; userId: string };

export function ProfileAvatar({ session }: { session?: PhotoSession }) {
  const [url, setUrl] = useState("");
  const client = session?.client;
  const userId = session?.userId;

  useEffect(() => {
    if (!client || !userId) return;
    let request: AbortController | undefined;
    let objectUrl = "";

    function replacePhoto(photo: Blob | null) {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      objectUrl = photo ? URL.createObjectURL(photo) : "";
      setUrl(objectUrl);
    }

    const load = async () => {
      request?.abort();
      request = new AbortController();
      const { signal } = request;
      try {
        const fileId = await readPhotoId(client, userId, signal);
        const photo = fileId
          ? await readPrivateImage(client, userId, fileId, signal)
          : null;
        if (!signal.aborted) replacePhoto(photo);
      } catch {
        if (!signal.aborted) replacePhoto(null);
      }
    };

    void load();
    window.addEventListener("focus", load);
    return () => {
      request?.abort();
      window.removeEventListener("focus", load);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [client, userId]);

  return (
    <span className="v2-profile-avatar">
      {session && url ? (
        <img src={url} alt="Foto de perfil" onError={() => setUrl("")} />
      ) : (
        <UserRound size={25} aria-hidden="true" />
      )}
    </span>
  );
}

export function ProfilePhotoSettings({ client, userId }: PhotoSession) {
  const [images, setImages] = useState<{ id: string; name: string }[] | null>(null);
  const [saved, setSaved] = useState("");
  const [selected, setSelected] = useState("");
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    void Promise.all([
      readPhotoId(client, userId, signal),
      client
        .from("files")
        .select("id,name")
        .eq("user_id", userId)
        .eq("kind", "upload")
        .in("media_type", imageTypes)
        .order("name")
        .abortSignal(signal),
    ])
      .then(([fileId, result]) => {
        if (signal.aborted) return;
        if (result.error) throw result.error;
        setImages(result.data);
        setSaved(fileId);
        setSelected(fileId);
      })
      .catch(() => {
        if (!signal.aborted)
          setFailure("Não foi possível carregar as imagens da sua biblioteca.");
      });
    return () => controller.abort();
  }, [client, userId]);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || selected === saved) return;
    setBusy(true);
    setFailure("");
    setNotice("");
    try {
      const { error } = await client.from("profiles").upsert(
        { id: userId, avatar_file_id: selected || null },
        { onConflict: "id" },
      );
      if (error) throw error;
      setSaved(selected);
      setNotice(
        selected ? "Foto de perfil salva." : "Foto de perfil removida.",
      );
    } catch {
      setFailure(
        "Não foi possível salvar a foto. Confira se a imagem ainda está em Arquivos.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <p>
        Escolha uma imagem da sua biblioteca pessoal. Use apenas imagens que
        você tem autorização para armazenar.
      </p>
      {!images && !failure && <p role="status">Carregando imagens…</p>}
      {images && images.length === 0 && !saved && (
        <p>Seus arquivos ainda não incluem imagens.</p>
      )}
      {images && (images.length > 0 || saved) && (
        <form className="v2-profile-form" onSubmit={(event) => void save(event)}>
          <label>
            Foto de perfil
            <select
              value={selected}
              onChange={(event) => setSelected(event.currentTarget.value)}
              disabled={busy}
            >
              <option value="">Sem foto</option>
              {images.map((image) => (
                <option key={image.id} value={image.id}>
                  {image.name}
                </option>
              ))}
            </select>
          </label>
          <button
            className="button"
            type="submit"
            disabled={busy || saved === selected}
          >
            {busy ? "Salvando…" : "Salvar foto"}
          </button>
        </form>
      )}
      <a href="#arquivos">Abrir Arquivos</a>
      {failure && <p className="v2-profile-error" role="alert">{failure}</p>}
      {notice && <p role="status">{notice}</p>}
    </>
  );
}
