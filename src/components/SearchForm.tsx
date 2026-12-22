import { useEffect, useRef, useState, type FormEvent } from "react";

export default function SearchForm({ onSearch }: { onSearch: (name: string) => void }) {
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSearch(draft.trim());
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <label>GitHub username
        <input ref={inputRef} value={draft} onChange={(e) => setDraft(e.target.value)} />
      </label>
      <button disabled={!draft.trim()}>Search</button>
    </form>
  );
}
