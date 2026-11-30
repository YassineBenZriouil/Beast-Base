import { useEffect, useState } from "react";

// Returns `value` once it has stopped changing for `delay` ms. The first render
// returns the initial value straight away, so deep links do not wait.
export default function useDebounce(value, delay = 250) {
    const [debounced, setDebounced] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => setDebounced(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);

    return debounced;
}
