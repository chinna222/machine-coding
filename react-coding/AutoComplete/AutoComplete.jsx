import { useCallback, useEffect, useState } from "react";
import { useDebounce } from "./hooks/useDebounce";
import styles from "./styles.module.css";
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
      if (!signal.aborted) {
        setResults(results.products);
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
    <div className={styles.searchContainer}>
      <input
        placeholder="Start typing..."
        className={styles.inputContainer}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {results.length > 0 ? (
        <div className={styles.resultsContainer}>
          {results.map((result) => (
            <div className={styles.resultItem}>{result.title}</div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default AutoComplete;
