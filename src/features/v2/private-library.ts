import type { SupabaseClient } from "@supabase/supabase-js";
import { normalizeSearch } from "../../search";

export const libraryBucket = "cti-private-files";
export const libraryFileLimit = 10 * 1024 * 1024;
export const libraryQuota = 100 * 1024 * 1024;
const pageSize = 500;

export type Folder = {
  id: string;
  user_id: string;
  parent_id: string | null;
  name: string;
  created_at: string;
  updated_at: string;
};

export type LibraryFile = {
  id: string;
  user_id: string;
  folder_id: string | null;
  name: string;
  kind: "upload" | "link" | "note";
  path: string | null;
  media_type: string | null;
  bytes: number;
  content: string | null;
  category: string | null;
  favorite: boolean;
  created_at: string;
  updated_at: string;
};

type PrivateFileObject = Pick<LibraryFile, "id" | "user_id" | "kind" | "path">;

const acceptedTypes: Record<string, string> = {
  pdf: "application/pdf",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  txt: "text/plain",
};

export const acceptedFileExtensions = Object.keys(acceptedTypes)
  .map((extension) => `.${extension}`)
  .join(",");

export function libraryName(input: string) {
  const value = input.trim();
  if (
    value.length < 1 ||
    value.length > 120 ||
    /[\u0000-\u001f\u007f/\\]/u.test(value) ||
    value === "." ||
    value === ".."
  ) {
    throw new Error(
      "Informe um nome de 1 a 120 caracteres, sem barras ou caracteres de controle.",
    );
  }
  return value;
}

export function safeExternalLink(input: string) {
  const candidate = input.trim();
  if (candidate.length > 2048 || /[\u0000-\u001f\u007f]/u.test(candidate))
    return null;
  try {
    const url = new URL(candidate);
    return (url.protocol === "https:" || url.protocol === "http:") &&
      !url.username &&
      !url.password &&
      url.href.length <= 2048
      ? url.href
      : null;
  } catch {
    return null;
  }
}

export async function validatedUpload(file: File, usedBytes: number) {
  if (file.size < 1 || file.size > libraryFileLimit)
    throw new Error("Escolha um arquivo entre 1 byte e 10 MiB.");
  if (usedBytes + file.size > libraryQuota)
    throw new Error("Este envio excederia a cota de 100 MiB.");
  const extension = file.name.split(".").pop()?.toLowerCase();
  const mime =
    extension && Object.hasOwn(acceptedTypes, extension)
      ? acceptedTypes[extension]
      : undefined;
  if (
    !mime ||
    (file.type &&
      file.type !== mime &&
      file.type !== "application/octet-stream")
  ) {
    throw new Error("Aceitamos PDF, JPEG, PNG, WebP e texto UTF-8 (.txt).");
  }

  const bytes = new Uint8Array(await file.slice(0, 4096).arrayBuffer());
  const ascii = new TextDecoder().decode(bytes.slice(0, 12));
  const hasBytes = (...signature: number[]) =>
    signature.every((byte, index) => bytes[index] === byte);
  const signatures: Record<string, boolean> = {
    "application/pdf": ascii.startsWith("%PDF-"),
    "image/jpeg": hasBytes(0xff, 0xd8, 0xff),
    "image/png": hasBytes(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a),
    "image/webp": ascii.startsWith("RIFF") && ascii.slice(8, 12) === "WEBP",
  };
  if (mime === "text/plain") {
    try {
      const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes, {
        stream: file.size > bytes.length,
      });
      if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u.test(text))
        throw new Error("unsupported text");
    } catch {
      throw new Error("O arquivo de texto precisa estar em UTF-8.");
    }
  } else if (!signatures[mime]) {
    throw new Error(
      "O conteúdo do arquivo não corresponde à extensão selecionada.",
    );
  }
  return mime;
}

export function privateObjectPath(userId: string, fileId: string) {
  const uuid =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuid.test(userId) || !uuid.test(fileId))
    throw new Error("Identificação do arquivo inválida.");
  return `${userId}/${fileId}`;
}

function validateObjectPath(userId: string, file: PrivateFileObject) {
  const expected = privateObjectPath(userId, file.id);
  if (
    file.kind !== "upload" ||
    file.user_id !== userId ||
    file.path !== expected
  )
    throw new Error("Arquivo indisponível.");
  return expected;
}

export function folderTrail(folders: Folder[], id: string | null) {
  const byId = new Map(folders.map((folder) => [folder.id, folder]));
  const visited = new Set<string>();
  const trail: Folder[] = [];
  let current = id;
  while (current && !visited.has(current)) {
    const folder = byId.get(current);
    if (!folder) break;
    visited.add(current);
    trail.unshift(folder);
    current = folder.parent_id;
  }
  return trail;
}

export function matchesLibraryText(
  query: string,
  ...values: (string | null | undefined)[]
) {
  const text = normalizeSearch(values.filter(Boolean).join(" "));
  return normalizeSearch(query)
    .split(" ")
    .every((term) => text.includes(term));
}

export async function readLibraryFiles(client: SupabaseClient, userId: string) {
  const files: LibraryFile[] = [];
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await client
      .from("files")
      .select("*")
      .eq("user_id", userId)
      .order("id")
      .range(offset, offset + pageSize - 1);
    if (error) throw new Error("Não foi possível carregar os arquivos.");
    files.push(...(data as LibraryFile[]));
    if (data.length < pageSize) return files;
  }
}

export async function readLibraryFolders(
  client: SupabaseClient,
  userId: string,
) {
  const folders: Folder[] = [];
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await client
      .from("folders")
      .select("*")
      .eq("user_id", userId)
      .order("id")
      .range(offset, offset + pageSize - 1);
    if (error) throw new Error("Não foi possível carregar as pastas.");
    folders.push(...(data as Folder[]));
    if (data.length < pageSize) return folders;
  }
}

export async function searchMyFiles(
  client: SupabaseClient,
  userId: string,
  query: string,
  signal?: AbortSignal,
) {
  if (!normalizeSearch(query)) return [];
  const matches: Pick<LibraryFile, "id" | "name" | "category">[] = [];
  for (let offset = 0; ; offset += pageSize) {
    signal?.throwIfAborted();
    const request = client
      .from("files")
      .select("id,name,category")
      .eq("user_id", userId)
      .order("id")
      .range(offset, offset + pageSize - 1);
    const { data, error } = await (signal
      ? request.abortSignal(signal)
      : request);
    if (error) throw new Error("Não foi possível pesquisar os arquivos.");
    matches.push(
      ...data.filter(({ name, category }) =>
        matchesLibraryText(query, name, category),
      ),
    );
    if (data.length < pageSize) return matches;
  }
}

export async function saveLibraryUpload(
  client: SupabaseClient,
  userId: string,
  folder: string | null,
  file: File,
  name: string,
  category: string | null,
  usedBytes: number,
) {
  const media = await validatedUpload(file, usedBytes);
  const id = crypto.randomUUID();
  const path = privateObjectPath(userId, id);
  const { error } = await client.from("files").insert({
    id,
    user_id: userId,
    folder_id: folder,
    name,
    category,
    kind: "upload",
    path,
    media_type: media,
    bytes: file.size,
  });
  if (error)
    throw new Error(
      "Não foi possível reservar o espaço. Confira a cota e atualize a lista.",
    );
  const storage = client.storage.from(libraryBucket);
  const { error: uploadError } = await client.functions.invoke("upload-file", {
    body: file,
    headers: { "x-file-id": id, "Content-Type": "application/octet-stream" },
  });
  if (uploadError) {
    const cleanup = await storage.remove([path]);
    if (!cleanup.error)
      await client.from("files").delete().eq("id", id).eq("user_id", userId);
    throw new Error(
      "O envio não foi confirmado. Atualize a lista antes de tentar novamente.",
    );
  }
}

export async function removeLibraryFile(
  client: SupabaseClient,
  userId: string,
  file: LibraryFile,
) {
  if (file.kind === "upload") {
    const path = validateObjectPath(userId, file);
    const { error } = await client.storage.from(libraryBucket).remove([path]);
    if (error)
      throw new Error(
        "Não foi possível excluir o arquivo privado. Tente novamente.",
      );
  }
  const { error } = await client
    .from("files")
    .delete()
    .eq("id", file.id)
    .eq("user_id", userId);
  if (error)
    throw new Error(
      "Não foi possível remover a entrada da biblioteca. Atualize a lista e tente novamente.",
    );
}

export async function openLibraryFile(
  client: SupabaseClient,
  userId: string,
  file: PrivateFileObject & Pick<LibraryFile, "name">,
  download = false,
) {
  const path = validateObjectPath(userId, file);
  const { data, error } = await client.storage
    .from(libraryBucket)
    .createSignedUrl(path, 60, download ? { download: file.name } : undefined);
  if (error || !data?.signedUrl)
    throw new Error(
      "Não foi possível abrir o arquivo. Confira a conexão e tente novamente.",
    );
  const url = safeExternalLink(data.signedUrl);
  if (!url) throw new Error("Endereço do arquivo inválido.");
  return url;
}
