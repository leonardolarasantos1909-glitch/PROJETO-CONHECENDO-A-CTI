import { describe, expect, it, vi } from "vitest";
import {
  publicAuthMessage,
  readAuthReturn,
  readRecoveryUser,
  saveRecoveryUser,
} from "./account-auth";
import { validAuthConfig } from "./auth-config";

function jwtFor(role: string) {
  return `e30.${btoa(JSON.stringify({ role })).replace(/=+$/, "")}.signature`;
}

const endpoint = "https://educacao.supabase.co";

describe("Configuração pública de autenticação", () => {
  it("aceita chaves públicas e endpoints HTTPS ou loopback local", () => {
    for (const key of [
      "sb_publishable_configuracao-de-teste",
      jwtFor("anon"),
    ]) {
      expect(validAuthConfig(endpoint, key)).toBe(true);
      expect(validAuthConfig("http://127.0.0.1:54321", key)).toBe(true);
    }
  });

  it("rejeita chaves administrativas e endpoints inseguros ou embutindo credenciais", () => {
    for (const key of [
      "",
      "sb_secret_configuracao-de-teste",
      jwtFor("service_role"),
      jwtFor("authenticated"),
      "invalid.jwt.key",
    ]) {
      expect(validAuthConfig(endpoint, key)).toBe(false);
    }
    for (const url of [
      "http://educacao.supabase.co",
      "data:text/plain,integração",
      "https://conta:senha@educacao.supabase.co",
      `${endpoint}?debug=1`,
    ]) {
      expect(validAuthConfig(url, "sb_publishable_configuracao-de-teste")).toBe(
        false,
      );
    }
  });

  it("reconhece apenas retornos marcados e mantém o fluxo PKCE separado da navegação", () => {
    expect(
      readAuthReturn(new URL("https://app.example/?code=avulso#escalas")),
    ).toBeNull();
    expect(
      readAuthReturn(
        new URL("https://app.example/?cti-auth=desconhecido&code=avulso"),
      ),
    ).toBeNull();
    expect(
      readAuthReturn(
        new URL("https://app.example/?cti-auth=recover&code=um-codigo"),
      ),
    ).toEqual({ mode: "recover", code: "um-codigo", hasError: false });
    expect(
      readAuthReturn(
        new URL("https://app.example/?cti-auth=confirm#error_code=otp_expired"),
      ),
    ).toMatchObject({ mode: "confirm", hasError: true });
  });

  it("restaura na mesma aba a redefinição iniciada e limpa o estado ao concluir", () => {
    const values = new Map<string, string>();
    vi.stubGlobal("sessionStorage", {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
      removeItem: (key: string) => values.delete(key),
    });
    try {
      expect(readRecoveryUser()).toBeNull();
      saveRecoveryUser("conta-autenticada");
      expect(readRecoveryUser()).toBe("conta-autenticada");
      saveRecoveryUser(null);
      expect(readRecoveryUser()).toBeNull();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("mostra erros locais em vez do corpo arbitrário de uma resposta", () => {
    expect(publicAuthMessage({ code: "email_not_confirmed" })).toContain(
      "confirme a conta",
    );
    expect(
      publicAuthMessage({ message: "texto interno da aplicação" }),
    ).not.toContain("texto interno");
  });
});
