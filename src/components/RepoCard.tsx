import type { Repo } from "../types";

export default function RepoCard({ repo }: { repo: Repo }) {
  return (
    <li className="card">
      <a href={repo.html_url} target="_blank" rel="noreferrer">{repo.name}</a>
      <p>{repo.description ?? "No description"}</p>
      <small>
        Stars: {repo.stargazers_count}, language: {repo.language ?? "not listed"}, updated: {new Date(repo.updated_at).toLocaleDateString()}
      </small>
    </li>
  );
}
