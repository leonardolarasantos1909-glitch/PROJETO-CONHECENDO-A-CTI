import { describe, expect, it } from "vitest";
import { confirmsAccountDeletion, maxFileBytes, matchesMediaType, readFileBody, recentAuthentication, validFileId } from "../functions/_shared/file-safety";

const utf8 = (value: string) => new TextEncoder().encode(value);
const stream = (...chunks: Uint8Array[]) => new ReadableStream<Uint8Array>({
  start(controller) {
    for (const chunk of chunks) controller.enqueue(chunk);
    controller.close();
  },
});

describe("validação de bytes no upload privado", () => {
  it("reconhece só os formatos autorizados nas respectivas assinaturas", () => {
    expect(matchesMediaType(utf8("%PDF-1.7"), "application/pdf")).toBe(true);
    expect(matchesMediaType(new Uint8Array([0xff, 0xd8, 0xff]), "image/jpeg")).toBe(true);
    expect(matchesMediaType(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), "image/png")).toBe(true);
    expect(matchesMediaType(utf8("RIFF1234WEBP"), "image/webp")).toBe(true);
    expect(matchesMediaType(utf8("Anotação de estudo\n"), "text/plain")).toBe(true);
    expect(matchesMediaType(utf8("%PDF-1.7"), "image/png")).toBe(false);
    expect(matchesMediaType(utf8("<svg />"), "image/svg+xml")).toBe(false);
    expect(matchesMediaType(new Uint8Array([0xff]), "text/plain")).toBe(false);
    expect(matchesMediaType(utf8("A\0B"), "text/plain")).toBe(false);
  });

  it("limita a leitura ao tamanho reservado e rejeita a transmissão truncada", async () => {
    expect(await readFileBody(stream(utf8("A"), utf8("bc")), 3)).toEqual(utf8("Abc"));
    expect(await readFileBody(stream(utf8("Abcd")), 3)).toBeNull();
    expect(await readFileBody(stream(utf8("A")), 3)).toBeNull();
    expect(await readFileBody(stream(), maxFileBytes + 1)).toBeNull();
    expect(await readFileBody(stream(), 0)).toBeNull();
  });

  it("restringe o identificador e impede segmentos de URL enviados pelo usuário", () => {
    expect(validFileId("10000000-0000-4000-8000-000000000001")).toBe(true);
    expect(validFileId("../arquivo")).toBe(false);
    expect(validFileId("%2e%2e%2f" )).toBe(false);
  });

  it("exige autenticação recente, sem tratar refresh de token como novo login", () => {
    const now = Date.parse("2026-12-12T12:00:00.000Z");
    const seconds = now / 1000;
    expect(recentAuthentication([{ method: "oauth", timestamp: seconds - 599 }], now)).toBe(true);
    expect(recentAuthentication([{ method: "password", timestamp: seconds - 601 }], now)).toBe(false);
    expect(recentAuthentication([{ method: "token_refresh", timestamp: seconds }], now)).toBe(false);
    expect(recentAuthentication([{ method: "password", timestamp: seconds + 60 }], now)).toBe(false);
    expect(recentAuthentication(null, now)).toBe(false);
  });

  it("exige confirmação explícita em um corpo JSON pequeno", async () => {
    const request = (body: string, contentType = "application/json; charset=utf-8") => new Request("https://cti.example/delete-account", {
      method: "POST", headers: { "content-type": contentType }, body,
    });
    expect(await confirmsAccountDeletion(request('{"confirmation":"EXCLUIR"}'))).toBe(true);
    expect(await confirmsAccountDeletion(request('{"confirmation":"Excluir"}'))).toBe(false);
    expect(await confirmsAccountDeletion(request('{"confirmation":"EXCLUIR"}', "text/plain"))).toBe(false);
    expect(await confirmsAccountDeletion(request('{"confirmation":"EXCLUIR"}' + " ".repeat(257)))).toBe(false);
    expect(await confirmsAccountDeletion(request("{"))).toBe(false);
  });
});
