import { useCallback } from "react";
import debounce from "lodash/debounce";

type Props = {
  onSearch: (term: string) => void;
};

export default function SearchBar({ onSearch }: Props) {
  const debounced = useCallback(
    debounce((val: string) => onSearch(val), 500),
    [onSearch]
  );

  return (
    <div className="searchbar">
      <input
        type="search"
        placeholder="Search movies (min 2 chars)..."
        className="search-input"
        onChange={(e) => debounced(e.target.value)}
      />
    </div>
  );
}
