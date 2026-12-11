import { query } from "../../../../infra/database.js";

export async function GET() {
  const atualizadoEm = new Date().toISOString();

  const versao = await query("SHOW server_version;");
  const maximoDeConexoes = await query("SHOW max_connections;");
  const conexoesAbertas = await query({
    text: "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });

  return Response.json({
    atualizado_em: atualizadoEm,
    dependencias: {
      banco_de_dados: {
        versao: versao.rows[0].server_version,
        maximo_de_conexoes: Number(maximoDeConexoes.rows[0].max_connections),
        conexoes_abertas: conexoesAbertas.rows[0].total,
      },
    },
  });
}
