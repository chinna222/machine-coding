import { useCallback, useEffect, useState } from "react";
import { useDebounce } from "./hooks/useDebounce";
function AutoComplete() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const fetchResults = useCallback(async (q) => {
    const url = new URL("https://dummyjson.com/products/search");
    url.searchParams.set("q", q);
    url.searchParams.set("limit", 10);
    const res = await fetch(url);
    const results = await res.json();
    setResults(results.products);
  }, []);
  const debouncedFetch = useDebounce(fetchResults, 500);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    debouncedFetch(query);
  }, [query]);
  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <div>
        {results.map((result) => (
          <div>{result.title}</div>
        ))}
      </div>
    </>
  );
}

export default AutoComplete;
