export const maxFileBytes = 10 * 1024 * 1024;

export function validFileId(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(value);
}

export async function readFileBody(stream: ReadableStream<Uint8Array>, expectedBytes: number) {
  if (!Number.isSafeInteger(expectedBytes) || expectedBytes < 1 || expectedBytes > maxFileBytes) return null;
  const data = new Uint8Array(expectedBytes);
  const reader = stream.getReader();
  let offset = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) return offset === expectedBytes ? data : null;
      if (offset + value.byteLength > expectedBytes) {
        await reader.cancel();
        return null;
      }
      data.set(value, offset);
      offset += value.byteLength;
    }
  } finally {
    reader.releaseLock();
  }
}

/** Check signatures in addition to browser-provided media metadata. */
export function matchesMediaType(bytes: Uint8Array, mediaType: string) {
  const at = (offset: number, sequence: readonly number[]) => sequence.every((value, index) => bytes[offset + index] === value);
  switch (mediaType) {
    case "application/pdf":
      return at(0, [0x25, 0x50, 0x44, 0x46, 0x2d]);
    case "image/jpeg":
      return at(0, [0xff, 0xd8, 0xff]);
    case "image/png":
      return at(0, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    case "image/webp":
      return at(0, [0x52, 0x49, 0x46, 0x46]) && at(8, [0x57, 0x45, 0x42, 0x50]);
    case "text/plain":
      try {
        const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
        return !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(text);
      } catch {
        return false;
      }
    default:
      return false;
  }
}

export function recentAuthentication(methods: unknown, now = Date.now()) {
  if (!Array.isArray(methods)) return false;
  return methods.some((method) => {
    if (!method || typeof method !== "object" || !["password", "oauth", "otp", "totp", "sso", "sso/saml"].includes(method.method)) return false;
    const age = now - Number(method.timestamp) * 1000;
    return Number.isFinite(age) && age >= -30_000 && age <= 10 * 60 * 1000;
  });
}

export async function confirmsAccountDeletion(request: Request) {
  const mediaType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (mediaType !== "application/json" || !request.body) return false;
  let received = 0;
  try {
    const body = request.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, stream) {
        received += chunk.byteLength;
        if (received > 256) stream.error(new Error("Confirmation is too large"));
        else stream.enqueue(chunk);
      },
    }));
    const data: unknown = await new Response(body).json();
    return Boolean(data && typeof data === "object" && "confirmation" in data && data.confirmation === "EXCLUIR");
  } catch {
    return false;
  }
}
