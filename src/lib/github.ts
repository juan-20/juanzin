/**
 * Metadados de repositórios buscados no build (estrelas, linguagem, último push).
 * Se a API falhar (offline, limite de requisições), o build continua sem esses dados.
 * Defina GITHUB_TOKEN no ambiente de build para evitar o limite de 60 req/h.
 */
export interface RepoMeta {
  stars: number;
  language: string | null;
  pushedAt: Date | null;
  url: string;
  archived: boolean;
}

const cache = new Map<string, Promise<RepoMeta | null>>();

async function fetchRepo(repo: string): Promise<RepoMeta | null> {
  const token = import.meta.env.GITHUB_TOKEN ?? process.env.GITHUB_TOKEN;
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'juanzin-site-build',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.warn(`[github] ${repo}: HTTP ${res.status}`);
      return null;
    }
    const data = await res.json();
    return {
      stars: data.stargazers_count ?? 0,
      language: data.language ?? null,
      pushedAt: data.pushed_at ? new Date(data.pushed_at) : null,
      url: data.html_url ?? `https://github.com/${repo}`,
      archived: Boolean(data.archived),
    };
  } catch (err) {
    console.warn(`[github] ${repo}: ${(err as Error).message}`);
    return null;
  }
}

export function getRepoMeta(repo: string) {
  if (!cache.has(repo)) cache.set(repo, fetchRepo(repo));
  return cache.get(repo)!;
}
