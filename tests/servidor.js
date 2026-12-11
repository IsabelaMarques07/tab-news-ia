import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { query } from "../infra/database.js";

// Espera o banco aceitar conexões, sobe o build de produção (`next start`)
// antes dos testes e o desliga ao final.
const PORTA = 3100;
const URL_BASE = `http://localhost:${PORTA}`;

async function esperarBanco(limiteEmMs = 30_000) {
  const inicio = Date.now();
  while (true) {
    try {
      await query("SELECT 1;");
      return;
    } catch (erro) {
      if (Date.now() - inicio > limiteEmMs) {
        throw new Error(
          `O banco não respondeu em ${limiteEmMs / 1000} s. Ele está de pé? (docker compose -f infra/compose.yaml up -d)`,
          { cause: erro },
        );
      }
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }
}

async function esperarServidor(processo, limiteEmMs = 30_000) {
  const inicio = Date.now();
  while (Date.now() - inicio < limiteEmMs) {
    if (processo.exitCode !== null) {
      throw new Error(`O servidor encerrou com o código ${processo.exitCode}.`);
    }
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }
  throw new Error(`O servidor não respondeu em ${limiteEmMs / 1000} s.`);
}

export default async function iniciarServidor({ provide }) {
  await esperarBanco();

  const binarioDoNext = createRequire(import.meta.url).resolve(
    "next/dist/bin/next",
  );
  const servidor = spawn(
    process.execPath,
    [binarioDoNext, "start", "-p", String(PORTA)],
    { stdio: "inherit" },
  );

  try {
    await esperarServidor(servidor);
  } catch (erro) {
    servidor.kill();
    throw erro;
  }

  provide("urlBase", URL_BASE);

  return async function desligarServidor() {
    if (servidor.exitCode !== null) return;
    const encerrado = new Promise((resolver) =>
      servidor.once("exit", resolver),
    );
    servidor.kill();
    await encerrado;
  };
}
