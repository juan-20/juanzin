// Tipos do Worker usados pelas rotas de src/pages/api/.
//
// O `wrangler types` completo redefine Element, Response etc. no escopo global
// e quebra os tipos do DOM nos <script> dos componentes. Por isso ele roda com
// --include-runtime=false (só o Env) e o pouco que usamos do runtime fica aqui.

declare namespace Cloudflare {
  interface Env {
    // Segredos (npm run spotify:auth gera o refresh token; veja o README)
    SPOTIFY_CLIENT_ID?: string;
    SPOTIFY_CLIENT_SECRET?: string;
    SPOTIFY_REFRESH_TOKEN?: string;
  }
}

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<unknown>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

declare module 'cloudflare:workers' {
  export const env: Cloudflare.Env;
}
