import type { Repo } from "./types";

export async function fetchRepos(username: string, signal: AbortSignal): Promise<Repo[]> {
  const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100`;
  const response = await fetch(url, { signal });
  if (response.status === 404) throw new Error("User not found. Check the spelling.");
  if (response.status === 403 || response.status === 429) throw new Error("GitHub refused the request, possibly the rate limit. Try later.");
  if (!response.ok) throw new Error(`Request failed (${response.status}).`);
  return (await response.json()) as Repo[];
}
