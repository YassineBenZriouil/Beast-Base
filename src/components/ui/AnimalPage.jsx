import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getAnimalById } from "../../data/fetcher";
import AnimalImage from "./AnimalImage";
import DataRows from "./DataRows";
import SpecimenNo from "./SpecimenNo";
import StatusScale from "./StatusScale";
import Page from "../../static/Page";
import { LoadingLine } from "../../utility/loading";
import { imageOf, measure, text } from "../../utility/format";
import { photoCredit, sentence, specimenNo, statusOf } from "../../utility/catalogue";
import { useAnimalCount, useCatalogue } from "../../utility/useCatalogue";
import { s } from "../../utility/styles";

// An entry is laid out like a specimen sheet: number, name, plate, then the
// same ruled sections in the same order for every animal.

const MEASUREMENTS = [
    ["Height", (a) => measure(a["Height (cm)"], "cm")],
    ["Weight", (a) => measure(a["Weight (kg)"], "kg")],
    ["Top speed", (a) => measure(a["Top Speed (km/h)"], "km/h")],
    ["Average speed", (a) => measure(a["Average Speed (km/h)"], "km/h")],
    ["Lifespan", (a) => measure(a["Lifespan (years)"], "years")],
    ["Gestation", (a) => measure(a["Gestation Period (days)"], "days")],
    ["Offspring per birth", (a) => measure(a["Offspring per Birth"])],
];

const NATURAL_HISTORY = [
    ["Family", (a) => text(a.Family)],
    ["Diet", (a) => (text(a.Diet) ? sentence(a.Diet) : null)],
    ["Social structure", (a) => text(a["Social Structure"])],
    ["Predators", (a) => text(a.Predators)],
    ["Colour", (a) => text(a.Color)],
];

function Section({ id, title, children }) {
    return (
        <section aria-labelledby={id} className={s.card}>
            <h2 id={id} className={s.label}>
                {title}
            </h2>
            {children}
        </section>
    );
}

function Prose({ label, value }) {
    return (
        <div>
            <h3 className="text-body text-text-muted">{label}</h3>
            <p className={`mt-stack-xs text-value ${value ? "text-text-primary" : "text-text-muted"}`}>
                {value ?? "Not recorded"}
            </p>
        </div>
    );
}

// Previous and next entries in catalogue order, once the catalogue is loaded.
function Neighbours({ id }) {
    const { animals } = useCatalogue();
    if (!animals) return null;
    const i = animals.findIndex((a) => String(a.id) === String(id));
    if (i < 0) return null;
    const links = [
        ["Previous entry", animals[i - 1]],
        ["Next entry", animals[i + 1]],
    ];

    return (
        <nav aria-label="Catalogue" className="mt-stack-lg grid grid-cols-2 gap-stack-md md:gap-stack-lg">
            {links.map(([label, animal]) =>
                animal ? (
                    <Link
                        key={label}
                        to={`/animal/${animal.id}`}
                        className={`group flex min-w-0 flex-col gap-stack-xs rounded-card-mobile md:rounded-card border border-border-subtle px-stack-md py-stack-md md:px-stack-lg transition-colors duration-(--ybz-motion-duration-hover) hover:border-border-input active:bg-state-active ${s.focusRing}`}
                    >
                        <span className={s.microLine}>{label}</span>
                        <span className="flex min-w-0 items-baseline gap-stack-sm">
                            <SpecimenNo id={animal.id} className="shrink-0" />
                            <span className="truncate text-title text-text-primary">
                                {text(animal.Animal)}
                            </span>
                        </span>
                    </Link>
                ) : (
                    <span key={label} />
                )
            )}
        </nav>
    );
}

export default function AnimalPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [state, setState] = useState({ id: null, animal: null });
    const total = useAnimalCount();

    useEffect(() => {
        let current = true;
        getAnimalById(id).then((animal) => {
            if (current) setState({ id, animal });
        });
        return () => {
            current = false;
        };
    }, [id]);

    // Back returns to wherever the user came from; a direct visit goes to Discover.
    const back = () =>
        location.key !== "default" ? navigate(-1) : navigate("/discover");

    const backButton = (
        <button type="button" onClick={back} className={s.ghostButton}>
            <ArrowLeft aria-hidden="true" strokeWidth={1.75} className={s.icon} />
            Back
        </button>
    );

    if (state.id !== id) {
        return (
            <Page wide docTitle="Loading" actions={backButton}>
                <LoadingLine>Loading entry…</LoadingLine>
            </Page>
        );
    }

    const animal = state.animal;
    if (!animal) {
        return (
            <Page
                title="No entry at this number"
                meta="The catalogue has no animal at this address. Check the link, or browse the catalogue."
                actions={backButton}
            >
                <Link to="/discover" className={s.button}>
                    Browse the catalogue
                </Link>
            </Page>
        );
    }

    const name = text(animal.Animal) ?? "Unnamed animal";
    const number = animal.id ?? id;
    const family = text(animal.Family);
    const status = statusOf(animal["Conservation Status"]);
    const credit = photoCredit(imageOf(animal));

    return (
        <Page
            wide
            title={name}
            docTitle={`${name} · No. ${specimenNo(number)}`}
            actions={backButton}
            kicker={
                <p className="flex flex-wrap items-baseline gap-x-stack-sm">
                    <SpecimenNo id={number} className="text-text-secondary" />
                    {total && (
                        <span className={s.specimen}>
                            <span aria-hidden="true">· </span>
                            {total} in the catalogue
                        </span>
                    )}
                </p>
            }
            meta={
                <p className={s.microLine}>
                    {[family ?? "Family not recorded", status.label].join(" · ")}
                </p>
            }
        >
            <figure>
                <AnimalImage
                    src={imageOf(animal)}
                    alt={name}
                    priority
                    sizes="(min-width: 1440px) 1160px, (min-width: 768px) calc(100vw - 280px), calc(100vw - 40px)"
                    className="aspect-[4/3] md:aspect-auto md:h-[440px] border border-border-subtle rounded-card-mobile md:rounded-card"
                />
                <figcaption className="mt-stack-sm flex flex-wrap gap-x-stack-sm text-caption text-text-muted">
                    <span className="font-mono tabular-nums">Plate {specimenNo(number)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{name}</span>
                    {credit && (
                        <>
                            <span aria-hidden="true">·</span>
                            <span>Photo: {credit}</span>
                        </>
                    )}
                </figcaption>
            </figure>

            <div className="mt-stack-xl grid items-start gap-stack-lg grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))]">
                <div className="flex flex-col gap-stack-lg">
                    <Section id="entry-measurements" title="Measurements">
                        <DataRows
                            rows={MEASUREMENTS.map(([label, get]) => [label, get(animal)])}
                        />
                    </Section>
                    <Section id="entry-history" title="Natural history">
                        <DataRows
                            rows={NATURAL_HISTORY.map(([label, get]) => [label, get(animal)])}
                        />
                    </Section>
                </div>
                <div className="flex flex-col gap-stack-lg">
                    <Section id="entry-status" title="Conservation status">
                        <StatusScale value={animal["Conservation Status"]} />
                    </Section>
                    <Section id="entry-range" title="Range and habitat">
                        <div className="flex flex-col gap-stack-lg">
                            <Prose label="Range" value={text(animal["Countries Found"])} />
                            <div role="separator" className={s.divider} />
                            <Prose label="Habitat" value={text(animal.Habitat)} />
                        </div>
                    </Section>
                </div>
            </div>

            <Neighbours id={number} />
        </Page>
    );
}
