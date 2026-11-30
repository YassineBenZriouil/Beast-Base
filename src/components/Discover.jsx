import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { getAnimals } from "../data/fetcher";
import AnimalCard from "./ui/AnimalCard";
import Page from "../static/Page";
import { LoadingLine } from "../utility/loading";
import { text } from "../utility/format";
import { STATUS_SCALE, sentence, statusOf } from "../utility/catalogue";
import { useAnimalCount, useCatalogue } from "../utility/useCatalogue";
import { s } from "../utility/styles";

// The catalogue index. Unfiltered, it pages through Firestore 10 at a time, in
// catalogue order. Filtered by diet or status (?diet=, ?status=), it filters the
// whole catalogue in memory (shared with search) and renders 24 cards at a time.

const GRID =
    "grid grid-cols-2 gap-stack-md md:gap-stack-lg md:grid-cols-[repeat(auto-fill,minmax(220px,1fr))]";
const CHUNK = 24;

const dietOf = (a) => (text(a.Diet) ? sentence(a.Diet) : "Not recorded");

// Calls `onReach` when the node comes within 600px of the viewport. Works inside
// the shell's scroll container. Re-observes whenever `deps` change, so a tall
// screen keeps loading until it is full.
function useSentinel(onReach, active, deps) {
    const ref = useRef(null);
    useEffect(() => {
        const node = ref.current;
        if (!node || !active) return;
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) onReach();
            },
            { rootMargin: "0px 0px 600px 0px" }
        );
        observer.observe(node);
        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [onReach, active, ...deps]);
    return ref;
}

function LoadError({ onRetry }) {
    return (
        <div role="status" className="flex flex-col items-start gap-stack-md">
            <p className="text-body text-error-text">
                Couldn't load the catalogue. Check your connection and try again.
            </p>
            <button type="button" onClick={onRetry} className={s.ghostButton}>
                Try again
            </button>
        </div>
    );
}

function Grid({ animals }) {
    return (
        <ul className={GRID}>
            {animals.map((animal, i) => (
                <li key={animal.id}>
                    <AnimalCard animal={animal} priority={i < 4} />
                </li>
            ))}
        </ul>
    );
}

// Unfiltered: the original infinite paging.
function PagedCatalogue({ total }) {
    const [animals, setAnimals] = useState([]);
    const [status, setStatus] = useState("idle"); // idle | loading | done
    const lastDocRef = useRef(null);
    const loadingRef = useRef(false);
    const doneRef = useRef(false);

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

    const sentinelRef = useSentinel(loadMore, status === "idle", [animals.length]);

    const retry = () => {
        doneRef.current = false;
        lastDocRef.current = null;
        setStatus("idle");
    };

    const failed = status === "done" && animals.length === 0;

    return (
        <>
            {animals.length > 0 && <Grid animals={animals} />}
            <div ref={sentinelRef} className="mt-stack-xl">
                {status === "loading" && <LoadingLine>Loading entries…</LoadingLine>}
                {status === "idle" && animals.length > 0 && total && (
                    <p className="text-body text-text-muted tabular-nums">
                        {animals.length} of {total} entries shown. More load as you scroll.
                    </p>
                )}
                {status === "done" && !failed && (
                    <p role="status" className="text-body text-text-muted tabular-nums">
                        End of the catalogue. All {animals.length} entries shown.
                    </p>
                )}
                {failed && <LoadError onRetry={retry} />}
            </div>
        </>
    );
}

// Filtered: a slice of the in-memory catalogue that grows as you scroll.
function FilteredCatalogue({ animals }) {
    const [shown, setShown] = useState(CHUNK);
    const more = shown < animals.length;
    const grow = useCallback(() => setShown((n) => n + CHUNK), []);
    const sentinelRef = useSentinel(grow, more, [shown]);

    if (animals.length === 0) {
        return (
            <div>
                <p className="text-title text-text-primary">No entries match</p>
                <p className="mt-stack-xs text-body text-text-muted">
                    No animal in the catalogue has both of these. Change a filter or clear them.
                </p>
            </div>
        );
    }

    return (
        <>
            <Grid animals={animals.slice(0, shown)} />
            <div ref={sentinelRef} className="mt-stack-xl">
                {!more && (
                    <p className="text-body text-text-muted tabular-nums">
                        All {animals.length} matching entries shown.
                    </p>
                )}
            </div>
        </>
    );
}

function Filters({ animals, diet, status, onChange, onClear }) {
    const ids = useId();

    const { diets, statuses } = useMemo(() => {
        const dietCounts = new Map();
        const statusCounts = new Map();
        for (const a of animals ?? []) {
            const d = dietOf(a);
            dietCounts.set(d, (dietCounts.get(d) ?? 0) + 1);
            const g = statusOf(a["Conservation Status"]).group;
            statusCounts.set(g, (statusCounts.get(g) ?? 0) + 1);
        }
        const onScale = STATUS_SCALE.filter((step) => statusCounts.has(step.label)).map(
            (step) => [step.label, statusCounts.get(step.label)]
        );
        const offScale = [...statusCounts]
            .filter(([g]) => !STATUS_SCALE.some((step) => step.label === g))
            .sort((a, b) => b[1] - a[1]);
        return {
            diets: [...dietCounts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])),
            statuses: [...onScale, ...offScale],
        };
    }, [animals]);

    const ready = Boolean(animals);
    const field = (id, label, value, key, all, options) => (
        <div className="min-w-0 flex-1 md:w-60 md:flex-none">
            <label htmlFor={id} className={`block ${s.label}`}>
                {label}
            </label>
            <div className="relative">
                <select
                    id={id}
                    value={value}
                    disabled={!ready}
                    onChange={(e) => onChange(key, e.target.value)}
                    className={s.select}
                >
                    <option value="">{all}</option>
                    {/* Keep a value from the URL selectable before the catalogue loads. */}
                    {!ready && value && <option value={value}>{value}</option>}
                    {options.map(([name, count]) => (
                        <option key={name} value={name}>
                            {name} ({count})
                        </option>
                    ))}
                </select>
                <ChevronDown
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-icon-md text-text-muted"
                />
            </div>
        </div>
    );

    return (
        <div className="mb-stack-xl flex flex-wrap items-end gap-stack-md">
            {field(`${ids}-diet`, "Diet", diet, "diet", "All diets", diets)}
            {field(`${ids}-status`, "Conservation status", status, "status", "All statuses", statuses)}
            {(diet || status) && (
                <button type="button" onClick={onClear} className={`${s.ghostButton} md:min-h-control`}>
                    Clear filters
                </button>
            )}
        </div>
    );
}

export default function Discover() {
    const [params, setParams] = useSearchParams();
    const diet = params.get("diet") ?? "";
    const status = params.get("status") ?? "";
    const filtered = Boolean(diet || status);
    const total = useAnimalCount();
    // Unfiltered, the full catalogue is only needed for the filter options.
    const catalogue = useCatalogue();

    const matches = useMemo(() => {
        if (!filtered || !catalogue.animals) return null;
        return catalogue.animals.filter(
            (a) =>
                (!diet || dietOf(a) === diet) &&
                (!status || statusOf(a["Conservation Status"]).group === status)
        );
    }, [filtered, catalogue.animals, diet, status]);

    const setFilter = (key, value) => {
        const next = new URLSearchParams(params);
        if (value) next.set(key, value);
        else next.delete(key);
        setParams(next, { replace: true });
    };

    const description = [diet, status].filter(Boolean).join(" · ");
    const meta = filtered
        ? matches
            ? `${matches.length} of ${total ?? catalogue.animals.length} entries · ${description}`
            : description
        : total
          ? `${total} entries in catalogue order, from No. 001.`
          : "Every animal in the catalogue, in catalogue order.";

    return (
        <Page wide title="Discover" meta={<span className="tabular-nums">{meta}</span>}>
            <Filters
                animals={catalogue.animals}
                diet={diet}
                status={status}
                onChange={setFilter}
                onClear={() => setParams({}, { replace: true })}
            />

            {!filtered && <PagedCatalogue total={total} />}
            {filtered && catalogue.status === "loading" && (
                <LoadingLine>Loading the catalogue…</LoadingLine>
            )}
            {filtered && catalogue.status === "error" && <LoadError onRetry={catalogue.retry} />}
            {/* A new filter starts a new slice at the first 24. */}
            {matches && <FilteredCatalogue key={`${diet}|${status}`} animals={matches} />}
        </Page>
    );
}
