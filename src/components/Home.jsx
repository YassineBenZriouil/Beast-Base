import { Suspense, lazy, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Logo from "../static/Logo";
import AnimalImage from "./ui/AnimalImage";
import DataRows from "./ui/DataRows";
import SpecimenNo from "./ui/SpecimenNo";
import Page from "../static/Page";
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

// The dome's box: tall on desktop, shorter on phones. The placeholder holds the
// same size so nothing shifts when the gallery arrives.
const DOME_BOX = "relative isolate h-[56dvh] min-h-[360px] md:h-[70dvh] md:min-h-[520px]";
const DomePlaceholder = () => <div aria-hidden="true" className={`${DOME_BOX} bg-bg-recessed`} />;

// Home is the catalogue's cover: the title with the real count, one specimen
// chosen by the date, and the catalogue indexed by status and by diet.

const PLATE_SIZES =
    "(min-width: 1112px) 560px, (min-width: 768px) calc(100vw - 280px), calc(100vw - 40px)";

function SpecimenOfTheDay({ animal, today }) {
    const name = text(animal.Animal) ?? "Unnamed animal";
    const status = statusOf(animal["Conservation Status"]);
    const credit = photoCredit(imageOf(animal));
    const rows = [
        ["Weight", measure(animal["Weight (kg)"], "kg")],
        ["Height", measure(animal["Height (cm)"], "cm")],
        ["Top speed", measure(animal["Top Speed (km/h)"], "km/h")],
        ["Lifespan", measure(animal["Lifespan (years)"], "years")],
        ["Range", text(animal["Countries Found"])],
    ];

    return (
        <section
            aria-labelledby="home-specimen"
            className="overflow-hidden bg-surface-card border border-border-subtle rounded-card-mobile md:rounded-card grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))]"
        >
            <figure className="flex flex-col">
                <AnimalImage
                    src={imageOf(animal)}
                    alt={name}
                    priority
                    sizes={PLATE_SIZES}
                    className="aspect-[4/3] flex-1"
                />
                <figcaption className="px-stack-md md:px-stack-lg py-stack-sm text-caption text-text-muted border-t border-border-subtle">
                    <span className="font-mono tabular-nums">Plate {specimenNo(animal.id)}</span>
                    {credit && ` · Photo: ${credit}`}
                </figcaption>
            </figure>

            <div className="flex flex-col p-card-padding-mobile md:p-card-padding">
                <p className="flex items-baseline justify-between gap-stack-md">
                    <span className={s.microLine}>Specimen of the day</span>
                    <time className={s.specimen}>{today}</time>
                </p>
                <div className="mt-stack-xl">
                    <SpecimenNo id={animal.id} className="text-text-secondary" />
                    <h2 id="home-specimen" className="mt-stack-xs text-heading text-text-primary">
                        {name}
                    </h2>
                    <p className={`mt-stack-sm ${s.microLine}`}>
                        {[text(animal.Family) ?? "Family not recorded", status.label].join(" · ")}
                    </p>
                </div>
                <div className="mt-stack-xl">
                    <DataRows rows={rows} />
                </div>
                <div className="mt-auto pt-stack-xl">
                    <Link to={`/animal/${animal.id}`} className={s.ghostButton}>
                        Open entry No. {specimenNo(animal.id)}
                        <ArrowRight aria-hidden="true" strokeWidth={1.75} className={s.icon} />
                    </Link>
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
        <div className="mt-stack-lg grid items-start gap-stack-lg grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))]">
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

    return (
        <Page wide docTitle="">
            <header className={`relative z-10 ${s.pageHeader}`}>
                <Logo size={40} className="text-text-primary" />
                <h1 className={`mt-stack-xl ${s.headline}`}>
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
                <div className="mt-stack-xl flex flex-wrap gap-stack-sm max-xs:flex-col">
                    <Link to="/discover" className={s.button}>
                        Browse the catalogue
                    </Link>
                    <Link to="/search" className={s.ghostButton}>
                        Search
                    </Link>
                </div>
            </header>

            {/* Pulled up under the header: the dome's top edge is a fade to the page colour. */}
            <div className={`${DOME_BOX} -mt-stack-2xl md:-mt-12 mb-stack-xl md:mb-stack-2xl`}>
                {catalogue.animals ? (
                    <Suspense fallback={<DomePlaceholder />}>
                        <DomeHero animals={catalogue.animals} />
                    </Suspense>
                ) : (
                    <DomePlaceholder />
                )}
            </div>

            {catalogue.status === "loading" && <LoadingLine>Loading the catalogue…</LoadingLine>}
            {catalogue.status === "error" && (
                <div role="status" className="flex flex-col items-start gap-stack-md">
                    <p className="text-body text-error-text">
                        Couldn't load the catalogue. Check your connection and try again.
                    </p>
                    <button type="button" onClick={catalogue.retry} className={s.ghostButton}>
                        Try again
                    </button>
                </div>
            )}
            {specimen && <SpecimenOfTheDay animal={specimen} today={formatDay(now)} />}
            {catalogue.animals && <CatalogueIndex animals={catalogue.animals} />}
        </Page>
    );
}
