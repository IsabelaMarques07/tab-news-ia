import { defineConfig } from "vitest/config";

// Os testes rodam o build de produção, que não lê o `.env.development`:
// carregamos aqui para o servidor e os testes usarem o banco local.
process.loadEnvFile(".env.development");

export default defineConfig({
  test: {
    globalSetup: "./tests/servidor.js",
  },
});
