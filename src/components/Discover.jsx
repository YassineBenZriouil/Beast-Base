import { useCallback, useEffect, useRef, useState } from "react";
import { getAnimals } from "../data/fetcher";
import AnimalCard from "./ui/AnimalCard";
import Page from "../static/Page";
import { LoadingLine } from "../utility/loading";
import { s } from "../utility/styles";

// Infinite paging: a sentinel below the grid loads the next page of 10 when it
// comes within 600px of the viewport. Works inside the shell's scroll container.
export default function Discover() {
    const [animals, setAnimals] = useState([]);
    const [status, setStatus] = useState("idle"); // idle | loading | done
    const lastDocRef = useRef(null);
    const loadingRef = useRef(false);
    const doneRef = useRef(false);
    const sentinelRef = useRef(null);

    const loadMore = useCallback(async () => {
        if (loadingRef.current || doneRef.current) return;
        loadingRef.current = true;
        setStatus("loading");

        const { animals: page, lastDoc } = await getAnimals(lastDocRef.current);

        lastDocRef.current = lastDoc;
        if (!lastDoc || page.length === 0) doneRef.current = true;
        setAnimals((prev) => {
            const seen = new Set(prev.map((a) => a.id));
            return [...prev, ...page.filter((a) => !seen.has(a.id))];
        });
        loadingRef.current = false;
        setStatus(doneRef.current ? "done" : "idle");
    }, []);

    // Re-observe after every page, so a tall screen keeps loading until it is full.
    useEffect(() => {
        const node = sentinelRef.current;
        if (!node || status !== "idle") return;
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) loadMore();
            },
            { rootMargin: "0px 0px 600px 0px" }
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [status, loadMore, animals.length]);

    const retry = () => {
        doneRef.current = false;
        lastDocRef.current = null;
        setStatus("idle");
    };

    const failed = status === "done" && animals.length === 0;

    return (
        <Page
            wide
            title="Discover"
            meta={
                animals.length > 0
                    ? `${animals.length} animals shown. More load as you scroll.`
                    : "Every animal in Beast Base, a page at a time."
            }
        >
            {animals.length > 0 && (
                <ul className="grid grid-cols-2 gap-stack-md md:gap-stack-lg md:grid-cols-[repeat(auto-fill,minmax(220px,1fr))]">
                    {animals.map((animal, i) => (
                        <li key={animal.id}>
                            <AnimalCard animal={animal} priority={i < 4} />
                        </li>
                    ))}
                </ul>
            )}

            <div ref={sentinelRef} className="mt-stack-xl">
                {status === "loading" && <LoadingLine>Loading animals…</LoadingLine>}
                {status === "done" && !failed && (
                    <p role="status" className="text-body text-text-muted">
                        All {animals.length} animals shown.
                    </p>
                )}
                {failed && (
                    <div role="status" className="flex flex-col items-start gap-stack-md">
                        <p className="text-body text-error-text">
                            Couldn't load animals. Check your connection and try again.
                        </p>
                        <button type="button" onClick={retry} className={s.ghostButton}>
                            Try again
                        </button>
                    </div>
                )}
            </div>
        </Page>
    );
}
