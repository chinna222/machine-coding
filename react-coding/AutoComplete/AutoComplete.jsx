import { useCallback, useEffect, useState, useRef, useId } from "react";

import { useDebounce } from "./hooks/useDebounce";
import { useOutsideClick } from "./hooks/useOutsideClick";
import styles from "./styles.module.css";

function AutoComplete() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isOpen, setIsOpen] = useState(false);

  const isSelection = useRef(false);
  const containerRef = useRef(null);
  const listboxId = useId();

  const fetchResults = useCallback(async (q, signal) => {
    const url = new URL("https://dummyjson.com/products/search");

    url.searchParams.set("q", q);
    url.searchParams.set("limit", "10");

    try {
      const res = await fetch(url, { signal });

      if (!res.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await res.json();

      if (!signal.aborted) {
        setResults(data.products);
        setActiveIndex(-1);
      }
    } catch (err) {
      if (!signal.aborted) {
        console.error(err);
      }
    }
  }, []);

  const handleOutsideClick = useCallback(() => {
    setIsOpen(false);
    setActiveIndex(-1);
  }, []);

  useOutsideClick(containerRef, handleOutsideClick);

  const debouncedFetch = useDebounce(fetchResults, 300);

  useEffect(() => {
    if (!query.trim() || isSelection.current) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    debouncedFetch(query, controller.signal);

    return () => {
      controller.abort();
      debouncedFetch.cancel();
    };
  }, [query, debouncedFetch]);

  const handleChange = (e) => {
    isSelection.current = false;

    setQuery(e.target.value);
    setResults([]);
    setActiveIndex(-1);
    setIsOpen(true);
  };

  const selectResult = (item) => {
    isSelection.current = true;

    setQuery(item.title);
    setResults([]);
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape" || e.key === "Tab") {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }

    if (!results.length) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setIsOpen(true);

        setActiveIndex((prev) => (prev >= results.length - 1 ? 0 : prev + 1));
        break;

      case "ArrowUp":
        e.preventDefault();
        setIsOpen(true);

        setActiveIndex((prev) => (prev <= 0 ? results.length - 1 : prev - 1));
        break;

      case "Enter":
        if (isOpen && results[activeIndex]) {
          e.preventDefault();
          selectResult(results[activeIndex]);
        }
        break;

      default:
        break;
    }
  };

  const showResults = isOpen && results.length > 0;

  return (
    <div ref={containerRef} className={styles.searchContainer}>
      <input
        placeholder="Start typing..."
        className={styles.inputContainer}
        value={query}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsOpen(true)}
        autoComplete="off"
        role="combobox"
        aria-label="Search products"
        aria-autocomplete="list"
        aria-expanded={showResults}
        aria-controls={listboxId}
        aria-activedescendant={
          showResults && results[activeIndex]
            ? `${listboxId}-${results[activeIndex].id}`
            : undefined
        }
      />

      <div
        id={listboxId}
        role="listbox"
        aria-label="Product suggestions"
        hidden={!showResults}
        className={styles.resultsContainer}
      >
        {results.map((result, index) => (
          <div
            key={result.id}
            id={`${listboxId}-${result.id}`}
            role="option"
            aria-selected={activeIndex === index}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => selectResult(result)}
            className={`${styles.resultItem} ${
              activeIndex === index ? styles.activeItem : ""
            }`}
          >
            {result.title}
          </div>
        ))}
      </div>
    </div>
  );
}

export default AutoComplete;
