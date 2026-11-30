import { Suspense, lazy, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import Logo from "../static/Logo";
import AnimalImage from "./ui/AnimalImage";
import DataRows from "./ui/DataRows";
import SpecimenNo from "./ui/SpecimenNo";
import { LoadingLine } from "../utility/loading";
import { imageOf, measure, text } from "../utility/format";
import {
    STATUS_SCALE,
    formatDay,
    photoCredit,
    pickForDay,
    sentence,
    specimenNo,
    statusOf,
} from "../utility/catalogue";
import { useAnimalCount, useCatalogue } from "../utility/useCatalogue";
import { s } from "../utility/styles";

// The dome of plates (React Bits' DomeGallery) and its gesture library load in
// their own chunk, after the first paint.
const DomeHero = lazy(() => import("./reactbits/DomeHero"));

// The placeholder fills the dome's box, so nothing shifts when the gallery arrives.
const DomePlaceholder = () => <div aria-hidden="true" className="absolute inset-0 bg-bg-recessed" />;

// Home is the catalogue's cover. The first screen holds the title and actions,
// the dome of plates and the specimen of the day; the catalogue indexed by
// status and by diet follows below.

function SpecimenOfTheDay({ animal, today }) {
    const name = text(animal.Animal) ?? "Unnamed animal";
    const no = specimenNo(animal.id);
    const status = statusOf(animal["Conservation Status"]);
    const credit = photoCredit(imageOf(animal));
    const to = `/animal/${animal.id}`;
    const rows = [
        ["Weight", measure(animal["Weight (kg)"], "kg")],
        ["Top speed", measure(animal["Top Speed (km/h)"], "km/h")],
        ["Lifespan", measure(animal["Lifespan (years)"], "years")],
    ];

    return (
        <section aria-labelledby="home-specimen" className={s.specimenCard}>
            {/* Phones: one compact row, the whole row is the link. */}
            <Link
                to={to}
                aria-label={`Open entry No. ${no}, ${name}`}
                className={`md:hidden flex items-center gap-stack-md p-stack-sm pr-stack-md min-h-touch-target active:bg-state-hover ${s.focusRing} rounded-card-mobile`}
            >
                <AnimalImage
                    src={imageOf(animal)}
                    alt=""
                    sizes="56px"
                    maxWidth={160}
                    compact
                    className="size-14 shrink-0 rounded-tab"
                />
                <span className="flex min-w-0 flex-1 flex-col gap-stack-xs">
                    <span className={s.microLine}>Specimen of the day</span>
                    <span className="flex min-w-0 items-baseline gap-stack-sm">
                        <span className={`${s.specimen} shrink-0`}>No. {no}</span>
                        <span className="truncate text-title text-text-primary">{name}</span>
                    </span>
                </span>
                <ArrowRight aria-hidden="true" strokeWidth={1.75} className={`${s.icon} text-text-muted`} />
            </Link>

            {/* Desktop: plate beside the number, name, key figures and the link. */}
            <div className="max-md:hidden grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                <figure className="relative flex flex-col border-r border-border-subtle">
                    <AnimalImage
                        src={imageOf(animal)}
                        alt={name}
                        priority
                        sizes="200px"
                        maxWidth={480}
                        className="flex-1 min-h-[160px]"
                    />
                    <figcaption className="px-stack-md py-stack-sm text-caption text-text-muted border-t border-border-subtle truncate">
                        <span className="font-mono tabular-nums">Plate {no}</span>
                        {credit && ` · ${credit}`}
                    </figcaption>
                </figure>
                <div className="flex min-w-0 flex-col p-stack-lg [@media(min-height:820px)]:p-stack-xl">
                    <p className="flex flex-wrap items-baseline justify-between gap-x-stack-md gap-y-stack-xs">
                        <span className={`${s.microLine} whitespace-nowrap`}>Specimen of the day</span>
                        <time className={s.specimen}>{today}</time>
                    </p>
                    <div className="mt-stack-md">
                        <SpecimenNo id={animal.id} className="text-text-secondary" />
                        <h2 id="home-specimen" className="mt-stack-xs truncate text-title text-text-primary">
                            {name}
                        </h2>
                        <p className={`mt-stack-xs line-clamp-2 ${s.microLine}`}>
                            {[text(animal.Family) ?? "Family not recorded", status.label].join(" · ")}
                        </p>
                    </div>
                    <div className="mt-stack-md [@media(max-height:760px)]:hidden">
                        <DataRows rows={rows} />
                    </div>
                    <div className="mt-auto pt-stack-lg">
                        <Link to={to} className={s.ghostButton}>
                            Open entry No. {no}
                            <ArrowRight aria-hidden="true" strokeWidth={1.75} className={s.icon} />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

// One ruled index row: label (with an optional mono code), count, link to the
// filtered catalogue.
function IndexRow({ to, code, label, count }) {
    const inner = (
        <>
            <span className="flex min-w-0 items-baseline gap-stack-md">
                {code !== undefined && (
                    <span className={`${s.specimen} w-stack-xl shrink-0`}>{code}</span>
                )}
                <span className="truncate text-body text-text-secondary">{label}</span>
            </span>
            <span
                className={`shrink-0 text-value tabular-nums ${
                    count ? "text-text-primary" : "text-text-muted"
                }`}
            >
                {count}
            </span>
        </>
    );
    const row = "flex items-baseline justify-between gap-stack-md py-stack-sm max-md:min-h-touch-target max-md:items-center";

    return (
        <li>
            {count ? (
                <Link
                    to={to}
                    className={`${row} -mx-stack-sm px-stack-sm rounded-tab transition-colors duration-(--ybz-motion-duration-hover) hover:bg-state-hover ${s.focusRing}`}
                >
                    {inner}
                </Link>
            ) : (
                <div className={row}>{inner}</div>
            )}
        </li>
    );
}

function CatalogueIndex({ animals }) {
    const { statuses, diets } = useMemo(() => {
        const byStatus = new Map();
        const byDiet = new Map();
        for (const a of animals) {
            const group = statusOf(a["Conservation Status"]).group;
            byStatus.set(group, (byStatus.get(group) ?? 0) + 1);
            const diet = text(a.Diet) ? sentence(a.Diet) : "Not recorded";
            byDiet.set(diet, (byDiet.get(diet) ?? 0) + 1);
        }
        const onScale = STATUS_SCALE.map((step) => ({
            code: step.code,
            label: step.label,
            count: byStatus.get(step.label) ?? 0,
        }));
        const offScale = [...byStatus]
            .filter(([group]) => !STATUS_SCALE.some((step) => step.label === group))
            .sort((a, b) => b[1] - a[1])
            .map(([label, count]) => ({ code: "", label, count }));
        return {
            statuses: [...onScale, ...offScale],
            diets: [...byDiet].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])),
        };
    }, [animals]);

    return (
        <div id="home-index" className="mt-stack-lg grid scroll-mt-stack-lg items-start gap-stack-lg grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))]">
            <section aria-labelledby="home-status" className={s.card}>
                <h2 id="home-status" className={s.label}>
                    By conservation status
                </h2>
                <ul className="flex flex-col">
                    {statuses.map(({ code, label, count }) => (
                        <IndexRow
                            key={label}
                            to={`/discover?status=${encodeURIComponent(label)}`}
                            code={code}
                            label={label}
                            count={count}
                        />
                    ))}
                </ul>
            </section>
            <section aria-labelledby="home-diet" className={s.card}>
                <h2 id="home-diet" className={s.label}>
                    By diet
                </h2>
                <ul className="flex flex-col">
                    {diets.map(([label, count]) => (
                        <IndexRow
                            key={label}
                            to={`/discover?diet=${encodeURIComponent(label)}`}
                            label={label}
                            count={count}
                        />
                    ))}
                </ul>
            </section>
        </div>
    );
}

export default function Home() {
    const count = useAnimalCount();
    const catalogue = useCatalogue();
    const now = useMemo(() => new Date(), []);
    const specimen = catalogue.animals ? pickForDay(catalogue.animals, now) : null;

    useEffect(() => {
        document.title = "Beast Base";
    }, []);

    return (
        <div className={s.panel}>
            <div className={s.homeHero}>
                <div className={s.homeHeroText}>
                    <header className="relative z-10">
                        <Logo size={40} className="text-text-primary max-md:hidden" />
                        <Logo size={28} className="text-text-primary md:hidden" />
                        <h1 className={`mt-stack-lg md:mt-stack-xl ${s.headline}`}>
                            A field guide to{" "}
                            {count ? (
                                <span className="tabular-nums">{count}</span>
                            ) : (
                                // Holds the number's width until the count arrives.
                                <span aria-hidden="true" className="invisible tabular-nums">
                                    000
                                </span>
                            )}{" "}
                            animals
                        </h1>
                        <p className={`${s.meta} max-w-panel-wide`}>
                            Each entry has a catalogue number, a photograph, measurements, range,
                            habitat and conservation status, set out the same way every time.
                        </p>
                        <div className="mt-stack-lg md:mt-stack-xl flex gap-stack-sm">
                            <Link to="/discover" className={`${s.button} max-md:flex-1`}>
                                Browse the catalogue
                            </Link>
                            <Link to="/search" className={`${s.ghostButton} max-md:px-stack-lg`}>
                                Search
                            </Link>
                        </div>
                    </header>

                    {/* Desktop: the specimen closes the text column. */}
                    <div className="max-md:hidden md:max-w-panel-wide">
                        <SpecimenSlot catalogue={catalogue} specimen={specimen} now={now} />
                    </div>
                </div>

                <div className={s.homeDome}>
                    {catalogue.animals ? (
                        <Suspense fallback={<DomePlaceholder />}>
                            <DomeHero animals={catalogue.animals} />
                        </Suspense>
                    ) : (
                        <DomePlaceholder />
                    )}
                </div>

                {/* Phones: the specimen sits under the dome. */}
                <div className="md:hidden relative z-10 shrink-0">
                    <SpecimenSlot catalogue={catalogue} specimen={specimen} now={now} />
                </div>
            </div>

            <div className={s.columnWide}>
                {/* The top of this line shows at the bottom of the first screen: there is more below. */}
                <a href="#home-index" className={s.homeMoreLink}>
                    <span>The catalogue, indexed</span>
                    <ArrowDown aria-hidden="true" strokeWidth={1.75} className="size-icon-sm" />
                </a>
                {catalogue.animals && <CatalogueIndex animals={catalogue.animals} />}
            </div>
        </div>
    );
}

// The specimen of the day, or the catalogue's loading and error states in its place.
function SpecimenSlot({ catalogue, specimen, now }) {
    if (catalogue.status === "loading") return <LoadingLine>Loading the catalogue…</LoadingLine>;
    if (catalogue.status === "error") {
        return (
            <div role="status" className="flex flex-col items-start gap-stack-md">
                <p className="text-body text-error-text">
                    Couldn't load the catalogue. Check your connection and try again.
                </p>
                <button type="button" onClick={catalogue.retry} className={s.ghostButton}>
                    Try again
                </button>
            </div>
        );
    }
    return specimen ? <SpecimenOfTheDay animal={specimen} today={formatDay(now)} /> : null;
}
