import { useState } from "react";
import type { Sort } from "./types";
import SearchForm from "./components/SearchForm";
import SortSelect from "./components/SortSelect";
import RepoExplorer from "./components/RepoExplorer";

export default function App() {
  const [username, setUsername] = useState("");
  const [sort, setSort] = useState<Sort>("stars");

  return (
    <main>
      <header className="app-header">
      <img src={`${import.meta.env.BASE_URL}repot.png`} alt="Repo Explorer Logo" width={100} height={80} />
      <h1>GitHub Explorer</h1>
      </header>
      <SearchForm onSearch={setUsername} />
      <SortSelect value={sort} onChange={setSort} />
      <RepoExplorer username={username} sort={sort} />
    </main>
  );
}
