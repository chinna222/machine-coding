import { useMemo } from "react";

export function useDebounce(fn, delay) {
  const debounce = useMemo(() => {
    let timer;
    function execute(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => {
        fn.apply(this, args);
      }, delay);
    }

    execute.cancel = () => {
      clearTimeout(timer);
    };
    return execute;
  }, [fn, delay]);
  return debounce;
}
