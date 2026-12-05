import { useMemo } from "react";

export function useDebounce(fn, delay) {
  const debounce = useMemo(() => {
    let timer;
    function execute(...args) {
      if (timer) {
        clearTimeout(timer);
      }
      timer = setTimeout(() => {
        fn.apply(this, args);
      }, delay);
    }
    return execute;
  }, [fn, delay]);
  return debounce;
}
