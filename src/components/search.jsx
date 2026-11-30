import { useEffect, useId, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { X } from "lucide-react";
import { isAnimalsLoaded, loadAnimals, searchAnimals } from "../data/fetcher";
import AnimalResCard from "./ui/AnimalResCard";
import Page from "../static/Page";
import { LoadingLine } from "../utility/loading";
import useDebounce from "../utility/useDebounce";
import { useAnimalCount } from "../utility/useCatalogue";
import { s } from "../utility/styles";

// Page-level search that updates as you type. The settled query lives in the URL
// (?q=tiger, written with replace so typing does not fill the history), so results
// survive Back from a detail page and can be linked to.
export default function Search() {
    const [params, setParams] = useSearchParams();
    const q = (params.get("q") ?? "").trim();

    const [draft, setDraft] = useState(q);
    const term = useDebounce(draft.trim(), 250);
    // The collection loads once per session; later visits start "ready".
    const [status, setStatus] = useState(() => (isAnimalsLoaded() ? "ready" : "loading"));
    const [settled, setSettled] = useState(null); // { term, items } of the last finished search
    const inputRef = useRef(null);
    const listRef = useRef(null);
    const writtenQ = useRef(q); // last ?q= this page wrote itself
    const lastTerm = useRef(term);
    const ids = useId();
    const total = useAnimalCount();

    // Load (or reuse) the collection as soon as the page mounts.
    useEffect(() => {
        if (status !== "loading") return;
        let current = true;
        loadAnimals().then(
            () => current && setStatus("ready"),
            () => current && setStatus("error")
        );
        return () => {
            current = false;
        };
    }, [status]);

    // Back/Forward or a link changed ?q= under us: show that query in the field.
    useEffect(() => {
        if (q === writtenQ.current) return;
        writtenQ.current = q;
        setDraft(q);
    }, [q]);

    // Keep ?q= in step with the settled query without adding history entries.
    // Only a newly settled term writes; a Back/Forward change to ?q= does not.
    useEffect(() => {
        if (term === lastTerm.current) return;
        lastTerm.current = term;
        if (term === q) return;
        writtenQ.current = term;
        setParams(term ? { q: term } : {}, { replace: true });
    }, [term, q, setParams]);

    // Run the search. The cleanup flag drops any response that arrives after a
    // newer query has started, so older results never overwrite newer ones.
    useEffect(() => {
        if (!term || status !== "ready") return;
        let current = true;
        searchAnimals(term).then((items) => {
            if (current) setSettled({ term, items });
        });
        return () => {
            current = false;
        };
    }, [term, status]);

    // An empty field shows the empty state at once; otherwise keep the last
    // results on screen until the next query settles (no flicker per keystroke).
    const hasQuery = draft.trim() !== "" && term !== "";
    const results = hasQuery && status === "ready" ? settled : null;
    const count = results?.items.length ?? 0;

    const clear = () => {
        setDraft("");
        inputRef.current?.focus();
    };

    // Enter moves to the first result, if there is one.
    const submit = (e) => {
        e.preventDefault();
        listRef.current?.querySelector("a")?.focus();
    };

    return (
        <Page
            title="Search"
            meta={
                total
                    ? `Find any of the ${total} entries by name, family or habitat.`
                    : "Find an entry by name, family or habitat."
            }
        >
            <form onSubmit={submit} role="search" noValidate className={s.card}>
                <label htmlFor={`${ids}-q`} className={`block ${s.label}`}>
                    Animal, family or habitat
                </label>
                <div className="relative">
                    <input
                        ref={inputRef}
                        id={`${ids}-q`}
                        type="search"
                        inputMode="search"
                        enterKeyHint="search"
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="off"
                        spellCheck="false"
                        // The page exists to search; put the cursor in the field.
                        autoFocus
                        placeholder="Search animals…"
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Escape" && draft) {
                                e.preventDefault();
                                clear();
                            }
                        }}
                        aria-controls={`${ids}-results`}
                        className={`${s.input} ${s.inputWithAction}`}
                    />
                    {draft && (
                        <button
                            type="button"
                            onClick={clear}
                            aria-label="Clear search"
                            className={`absolute inset-y-0 right-1 my-auto ${s.iconButton}`}
                        >
                            <X aria-hidden="true" strokeWidth={1.75} className={s.icon} />
                        </button>
                    )}
                </div>
            </form>

            <div id={`${ids}-results`} className="mt-stack-xl">
                {/* Always mounted so screen readers hear each new count. */}
                <p
                    role="status"
                    aria-live="polite"
                    className={results && count > 0 ? "mb-stack-md text-body text-text-muted tabular-nums" : "sr-only"}
                >
                    {results &&
                        count > 0 &&
                        `${count} ${count === 1 ? "entry" : "entries"}${total ? ` of ${total}` : ""}`}
                    {results && count === 0 && "No entries found"}
                </p>

                {hasQuery && status === "loading" && <LoadingLine>Loading the catalogue…</LoadingLine>}

                {status === "error" && (
                    <div>
                        <p className="text-title text-text-primary">Couldn’t load the catalogue</p>
                        <p className="mt-stack-xs max-w-[460px] text-body text-text-muted">
                            Check your connection, then try again.
                        </p>
                        <button
                            type="button"
                            onClick={() => setStatus("loading")}
                            className={`mt-stack-md ${s.ghostButton}`}
                        >
                            Try again
                        </button>
                    </div>
                )}

                {results && count > 0 && (
                    <ul
                        ref={listRef}
                        aria-label={`Results for ${results.term}`}
                        className="overflow-hidden bg-surface-card border border-border-subtle rounded-card-mobile md:rounded-card divide-y divide-border-subtle"
                    >
                        {results.items.map((animal) => (
                            <li key={animal.id}>
                                <AnimalResCard animal={animal} />
                            </li>
                        ))}
                    </ul>
                )}

                {results && count === 0 && (
                    <div aria-hidden="true">
                        <p className="text-title text-text-primary">No entries found</p>
                        <p className="mt-stack-xs max-w-[460px] text-body text-text-muted">
                            No entry matches “{results.term}”. Try another name, such as lion or eagle, or a family such as Felidae.
                        </p>
                    </div>
                )}
            </div>
        </Page>
    );
}
