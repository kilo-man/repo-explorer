import { useEffect, useState } from "react";
import type { Repo, Sort } from "../types";
import { fetchRepos } from "../api";
import RepoCard from "./RepoCard";

type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; repos: Repo[] };

function sortRepos(repos: Repo[], sort: Sort) {
  return [...repos].sort((a, b) => {
    if (sort === "stars") return b.stargazers_count - a.stargazers_count;
    if (sort === "updated") return b.updated_at.localeCompare(a.updated_at);
    return a.name.localeCompare(b.name);
  });
}

export default function RepoExplorer({ username, sort }: { username: string; sort: Sort }) {
  const [state, setState] = useState<State>({ status: "idle" });

  useEffect(() => {
    const controller = new AbortController();
    async function loadRepos() {
      setState({ status: "loading" });
      try {
        const repos = await fetchRepos(username, controller.signal);
        setState({ status: "success", repos });
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        const message = error instanceof Error ? error.message : "Could not load repositories.";
        setState({ status: "error", message });
      }
    }
    if (username) loadRepos();
    return () => controller.abort();
  }, [username]);

  if (state.status === "idle") return <p>Type a username and press Search.</p>;
  if (state.status === "loading") return <p role="status">Loading repositories...</p>;
  if (state.status === "error") return <p role="alert">{state.message}</p>;
  if (state.repos.length === 0) return <p>This user has no public repositories.</p>;

  return (
    <ul>
      {sortRepos(state.repos, sort).map((repo) => (
        <RepoCard key={repo.id} repo={repo} />
      ))}
    </ul>
  );
}
