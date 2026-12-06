import { useCallback, useEffect, useState, useRef } from "react";
import { useDebounce } from "./hooks/useDebounce";
import { useOutsideClick } from "./hooks/useOutsideClick";
import styles from "./styles.module.css";
function AutoComplete() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const isSelection = useRef(false);
  const containerRef = useRef(null);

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

  const handleOutsideClick = useCallback(() => {
    setResults([]);
  }, []);

  useOutsideClick(containerRef, handleOutsideClick);

  const debouncedFetch = useDebounce(fetchResults, 300);

  useEffect(() => {
    if (!query.trim() || isSelection.current) {
      isSelection.current = false;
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

  const selectResult = (id) => {
    isSelection.current = true;
    const selectedItem = results.find((res) => res.id === id);
    setQuery(selectedItem.title);
  };
  return (
    <div ref={containerRef} className={styles.searchContainer}>
      <input
        placeholder="Start typing..."
        className={styles.inputContainer}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {results.length > 0 ? (
        <div onClick={selectResult} className={styles.resultsContainer}>
          {results.map((result) => (
            <div
              onClick={() => selectResult(result.id)}
              key={result.id}
              className={styles.resultItem}
            >
              {result.title}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default AutoComplete;
