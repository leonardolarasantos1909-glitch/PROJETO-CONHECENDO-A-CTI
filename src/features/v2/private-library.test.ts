import { createClient } from "@supabase/supabase-js";
import { describe, expect, it, vi } from "vitest";
import {
  folderTrail,
  libraryFileLimit,
  libraryName,
  libraryQuota,
  matchesLibraryText,
  privateObjectPath,
  safeExternalLink,
  searchMyFiles,
  validatedUpload,
  type Folder,
} from "./private-library";

const pdf = new File(["%PDF-1.4\nConteúdo educacional"], "Resumo.pdf", {
  type: "application/pdf",
});

function folder(id: string, parent_id: string | null): Folder {
  return {
    id,
    parent_id,
    name: id,
    user_id: "test",
    created_at: "",
    updated_at: "",
  };
}

describe("Biblioteca pessoal", () => {
  it("valida extensão, tipo e assinatura do arquivo e aceita tipos seguros", async () => {
    await expect(validatedUpload(pdf, 0)).resolves.toBe("application/pdf");
    await expect(
      validatedUpload(new File(["Anotação"], "resumo.txt"), 0),
    ).resolves.toBe("text/plain");
    const png = new Uint8Array([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
    ]);
    await expect(
      validatedUpload(new File([png], "figura.PNG"), 0),
    ).resolves.toBe("image/png");
    await expect(
      validatedUpload(
        new File(["<svg/>"], "falso.pdf", { type: "application/pdf" }),
        0,
      ),
    ).rejects.toThrow("não corresponde");
    await expect(
      validatedUpload(new File(["x"], "figura.svg"), 0),
    ).rejects.toThrow("Aceitamos");
    await expect(
      validatedUpload(new File([pdf], "falso.txt", { type: "text/html" }), 0),
    ).rejects.toThrow("Aceitamos");
    await expect(
      validatedUpload(new File([new Uint8Array([0xff, 0])], "binario.txt"), 0),
    ).rejects.toThrow("UTF-8");
  });

  it("rejeita arquivos vazios, tamanho excedente e cotas excedidas", async () => {
    await expect(validatedUpload(new File([], "vazio.pdf"), 0)).rejects.toThrow(
      "10 MiB",
    );
    const large = new File(
      [new Uint8Array(libraryFileLimit + 1)],
      "grande.pdf",
    );
    await expect(validatedUpload(large, 0)).rejects.toThrow("10 MiB");
    await expect(validatedUpload(pdf, libraryQuota - pdf.size)).resolves.toBe(
      "application/pdf",
    );
    await expect(
      validatedUpload(pdf, libraryQuota - pdf.size + 1),
    ).rejects.toThrow("cota");
  });

  it("restringe caminhos a identificadores e links a destinos HTTP(S)", () => {
    const user = "0e6b9130-a081-49a2-b774-0897469ec830";
    const file = "9a209f04-23a2-421b-854d-72009aa1f501";
    expect(privateObjectPath(user, file)).toBe(`${user}/${file}`);
    expect(() => privateObjectPath(user, "../outro")).toThrow();
    expect(safeExternalLink("https://example.org/a?b=3")).toBe(
      "https://example.org/a?b=3",
    );
    for (const link of [
      "javascript:alert(1)",
      "data:text/html,hello",
      "//example.org",
      "https://user:secret@example.org",
      "https://examp\nle.org",
    ]) {
      expect(safeExternalLink(link)).toBeNull();
    }
  });

  it("preserva nomes legítimos e encontra termos sem acentuação", () => {
    expect(libraryName("  Revisão de hemodiálise  ")).toBe(
      "Revisão de hemodiálise",
    );
    expect(() => libraryName("../certificado")).toThrow();
    expect(() => libraryName("\u0000nome")).toThrow();
    expect(
      matchesLibraryText("hemodialise resumo", "Resumo de Hemodiálise", "CTI"),
    ).toBe(true);
    expect(matchesLibraryText("cardio", "Resumo de Hemodiálise", "CTI")).toBe(
      false,
    );
  });

  it("pesquisa só os metadados do usuário e ignora páginas canceladas", async () => {
    const result = {
      id: "resumo",
      name: "Resumo de Hemodiálise",
      category: "CTI",
    };
    const request = vi.fn<typeof fetch>(async (input) => {
      const url = new URL(String(input));
      expect(url.searchParams.get("select")).toBe("id,name,category");
      expect(url.searchParams.get("user_id")).toBe("eq.dono");
      return Response.json([
        result,
        { id: "outro", name: "Outros", category: null },
      ]);
    });
    const client = createClient("https://example.org", "test-key", {
      auth: { persistSession: false },
      global: { fetch: request },
    });

    await expect(
      searchMyFiles(client, "dono", "hemodialise CTI"),
    ).resolves.toEqual([result]);
    const controller = new AbortController();
    controller.abort();
    await expect(
      searchMyFiles(client, "dono", "CTI", controller.signal),
    ).rejects.toMatchObject({ name: "AbortError" });
    expect(request).toHaveBeenCalledTimes(1);
  });

  it("resolve pastas aninhadas e interrompe ciclos e encadeamentos ausentes", () => {
    const folders = [folder("a", null), folder("b", "a"), folder("c", "b")];
    expect(folderTrail(folders, "c").map(({ id }) => id)).toEqual([
      "a",
      "b",
      "c",
    ]);
    expect(folderTrail(folders, "outro")).toEqual([]);
    expect(folderTrail([folder("c", "c")], "c")).toHaveLength(1);
  });
});
