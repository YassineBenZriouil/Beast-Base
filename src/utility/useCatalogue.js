import { useEffect, useState } from "react";
import { getAnimalCount, isAnimalsLoaded, loadAnimals } from "../data/fetcher";

// The whole catalogue, sorted by specimen number. It shares loadAnimals()'s
// session cache with search, so it is fetched at most once per visit.
// `enabled` lets a page start the load only once it needs it.

let sorted = null; // { index, animals } for the index it was built from

function animalsOf(index) {
    if (sorted?.index !== index) {
        const animals = index
            .map((entry) => entry.animal)
            .sort((a, b) => Number(a.id) - Number(b.id));
        sorted = { index, animals };
    }
    return sorted.animals;
}

export function useCatalogue(enabled = true) {
    const [state, setState] = useState(() => ({
        status: isAnimalsLoaded() ? "ready" : "loading",
        animals: sorted?.animals ?? null,
    }));
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        if (!enabled) return;
        let current = true;
        loadAnimals().then(
            (index) => current && setState({ status: "ready", animals: animalsOf(index) }),
            () => current && setState({ status: "error", animals: null })
        );
        return () => {
            current = false;
        };
    }, [enabled, attempt]);

    const retry = () => {
        setState({ status: "loading", animals: null });
        setAttempt((n) => n + 1);
    };

    return { ...state, retry };
}

// The number of animals in the catalogue, or null until it is known.
export function useAnimalCount() {
    const [count, setCount] = useState(null);

    useEffect(() => {
        let current = true;
        getAnimalCount().then(
            (n) => current && setCount(n),
            () => {}
        );
        return () => {
            current = false;
        };
    }, []);

    return count;
}
