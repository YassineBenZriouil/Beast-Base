import { useEffect, useId, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search as SearchIcon } from "lucide-react";
import { searchAnimals } from "../data/fetcher";
import AnimalResCard from "./ui/AnimalResCard";
import Page from "../static/Page";
import { Spinner } from "../utility/loading";
import { s } from "../utility/styles";

// Page-level search. The query lives in the URL (?q=tiger), so results survive
// Back from a detail page and can be linked to.
export default function Search() {
    const [params, setParams] = useSearchParams();
    const q = (params.get("q") ?? "").trim();

    const [draft, setDraft] = useState(q);
    const [results, setResults] = useState(null); // null until a search has run
    const [busy, setBusy] = useState(false);
    const [invalid, setInvalid] = useState(false);
    const inputRef = useRef(null);
    const ids = useId();

    // Run the search whenever the query in the URL changes.
    useEffect(() => {
        if (!q) {
            setResults(null);
            return;
        }
        let current = true;
        setBusy(true);
        searchAnimals(q).then((data) => {
            if (!current) return;
            const sorted = [...data].sort((a, b) =>
                String(a.Animal).localeCompare(String(b.Animal))
            );
            setResults(sorted);
            setBusy(false);
        });
        return () => {
            current = false;
        };
    }, [q]);

    const submit = (e) => {
        e.preventDefault();
        const value = draft.trim();
        if (!value) {
            // Replay the shake on every failed submit.
            const el = inputRef.current;
            setInvalid(false);
            if (el) void el.offsetWidth;
            requestAnimationFrame(() => setInvalid(true));
            el?.focus();
            return;
        }
        setInvalid(false);
        setParams({ q: value });
    };

    return (
        <Page title="Search" meta="Find an animal by name.">
            <form onSubmit={submit} role="search" noValidate className={s.card}>
                <label htmlFor={`${ids}-q`} className={`block ${s.label}`}>
                    Animal name
                </label>
                <div className="flex gap-2.5 max-xs:flex-col">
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
                        placeholder="Search animals…"
                        value={draft}
                        onChange={(e) => {
                            setDraft(e.target.value);
                            if (invalid && e.target.value.trim()) setInvalid(false);
                        }}
                        aria-invalid={invalid || undefined}
                        aria-describedby={invalid ? `${ids}-err` : undefined}
                        className={`${s.input} ${invalid ? "ybz-input-invalid" : ""}`}
                    />
                    <button
                        type="submit"
                        disabled={busy}
                        aria-busy={busy || undefined}
                        className={s.button}
                    >
                        <span className="inline-flex size-icon-button items-center justify-center">
                            {busy ? (
                                <Spinner />
                            ) : (
                                <SearchIcon aria-hidden="true" strokeWidth={1.75} className={s.icon} />
                            )}
                        </span>
                        Search
                    </button>
                </div>
                {invalid && (
                    <p id={`${ids}-err`} className="mt-stack-sm text-body text-error-text">
                        Enter an animal name, such as tiger.
                    </p>
                )}
            </form>

            <div aria-live="polite" className="mt-stack-xl">
                {results && !busy && results.length > 0 && (
                    <section aria-labelledby={`${ids}-res`}>
                        <h2 id={`${ids}-res`} className="mb-stack-md text-body text-text-muted">
                            {results.length} {results.length === 1 ? "result" : "results"} for “{q}”
                        </h2>
                        <ul className="overflow-hidden bg-surface-card border border-border-subtle rounded-card-mobile md:rounded-card divide-y divide-border-subtle">
                            {results.map((animal) => (
                                <li key={animal.id}>
                                    <AnimalResCard animal={animal} />
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {results && !busy && results.length === 0 && (
                    <div>
                        <p className="text-title text-text-primary">No animals found</p>
                        <p className="mt-stack-xs max-w-[460px] text-body text-text-muted">
                            Nothing matches “{q}”. Try another name, such as lion or eagle.
                        </p>
                    </div>
                )}
            </div>
        </Page>
    );
}
