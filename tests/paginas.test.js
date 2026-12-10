import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("Páginas", () => {
  test("a home responde 200 e mostra “Em Construção”", async () => {
    const resposta = await fetch(urlBase);
    expect(resposta.status).toBe(200);
    expect(await resposta.text()).toContain("Em Construção");
  });

  test("um endereço que não existe responde 404", async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);
    expect(resposta.status).toBe(404);
  });
});
