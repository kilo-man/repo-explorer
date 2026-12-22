import type { Sort } from "../types";

type Props = { value: Sort; onChange: (value: Sort) => void };

export default function SortSelect({ value, onChange }: Props) {
  return (
    <label>Sort by
      <select value={value} onChange={(e) => onChange(e.target.value as Sort)}>
        <option value="stars">Most stars</option>
        <option value="updated">Recently updated</option>
        <option value="name">Name A-Z</option>
      </select>
    </label>
  );
}
