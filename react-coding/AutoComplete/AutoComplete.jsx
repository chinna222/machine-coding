import { useCallback, useEffect, useState } from "react";
import { useDebounce } from "./hooks/useDebounce";
function AutoComplete() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const fetchResults = useCallback(async (q, signal) => {
    const url = new URL("https://dummyjson.com/products/search");
    url.searchParams.set("q", q);
    url.searchParams.set("limit", 10);
    try {
      const res = await fetch(url, { signal });
      const results = await res.json();
      setResults(results.products);
      if (!signal.aborted) {
      }
    } catch (err) {
      console.log(err);
    }
  }, []);
  const debouncedFetch = useDebounce(fetchResults, 300);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const controller = new AbortController();
    debouncedFetch(query, controller.signal);
    return () => {
      controller.abort();
      debouncedFetch.cancel();
    };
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
