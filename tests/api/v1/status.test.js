import { describe, expect, inject, test } from "vitest";
import { query } from "../../../infra/database.js";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("responde 200 com a data atual e os dados reais do banco", async () => {
    const antes = new Date();
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    const depois = new Date();

    expect(resposta.status).toBe(200);
    const corpo = await resposta.json();

    const atualizadoEm = new Date(corpo.atualizado_em);
    expect(corpo.atualizado_em).toBe(atualizadoEm.toISOString());
    expect(atualizadoEm.getTime()).toBeGreaterThanOrEqual(antes.getTime());
    expect(atualizadoEm.getTime()).toBeLessThanOrEqual(depois.getTime());

    const banco = corpo.dependencias.banco_de_dados;
    const versao = await query("SHOW server_version;");
    const maximo = await query("SHOW max_connections;");
    expect(banco.versao).toBe(versao.rows[0].server_version);
    expect(banco.maximo_de_conexoes).toBe(
      Number(maximo.rows[0].max_connections),
    );

    // A própria rota mantém uma conexão aberta enquanto conta as conexões.
    expect(banco.conexoes_abertas).toBe(1);
  });
});

test("acessa a rota sem conferir nada", async () => {
  await fetch(`${urlBase}/api/v1/status`);
});
