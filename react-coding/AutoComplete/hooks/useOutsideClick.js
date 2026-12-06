import { useEffect } from "react";

export function useOutsideClick(containerRef, callback) {
  const clickListener = (e) => {
    if (containerRef.current && !containerRef.current.contains(e.target)) {
      callback();
    }
  };
  useEffect(() => {
    document.addEventListener("click", clickListener);
    return () => document.removeEventListener("click", clickListener);
  }, []);
}
