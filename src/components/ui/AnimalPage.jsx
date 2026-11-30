import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getAnimalById } from "../../data/fetcher";
import AnimalImage from "./AnimalImage";
import Page from "../../static/Page";
import { LoadingLine } from "../../utility/loading";
import { imageOf, text, withUnit } from "../../utility/format";
import { s } from "../../utility/styles";

const PROFILE = [
    ["Family", (a) => text(a.Family)],
    ["Habitat", (a) => text(a.Habitat)],
    ["Colour", (a) => text(a.Color)],
    ["Diet", (a) => text(a.Diet)],
    ["Social structure", (a) => text(a["Social Structure"])],
    ["Predators", (a) => text(a.Predators)],
    ["Countries found", (a) => text(a["Countries Found"])],
    ["Conservation status", (a) => text(a["Conservation Status"])],
];

const MEASUREMENTS = [
    ["Height", (a) => withUnit(a["Height (cm)"], "cm")],
    ["Weight", (a) => withUnit(a["Weight (kg)"], "kg")],
    ["Top speed", (a) => withUnit(a["Top Speed (km/h)"], "km/h")],
    ["Average speed", (a) => withUnit(a["Average Speed (km/h)"], "km/h")],
    ["Lifespan", (a) => withUnit(a["Lifespan (years)"], "years")],
    ["Gestation period", (a) => withUnit(a["Gestation Period (days)"], "days")],
    ["Offspring per birth", (a) => text(a["Offspring per Birth"])],
];

function Facts({ id, title, rows, animal }) {
    return (
        <section aria-labelledby={id} className={s.card}>
            <h2 id={id} className={s.label}>
                {title}
            </h2>
            <dl className="flex flex-col gap-stack-lg">
                {rows.map(([label, get]) => {
                    const value = get(animal);
                    return (
                        <div key={label} className={s.row}>
                            <dt className={s.rowLabel}>{label}</dt>
                            <dd className={value ? s.rowValue : `${s.rowValue} text-text-muted`}>
                                {value ?? "n/a"}
                            </dd>
                        </div>
                    );
                })}
            </dl>
        </section>
    );
}

export default function AnimalPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [state, setState] = useState({ id: null, animal: null });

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
                <LoadingLine>Loading animal…</LoadingLine>
            </Page>
        );
    }

    const animal = state.animal;
    if (!animal) {
        return (
            <Page
                title="Animal not found"
                meta="Couldn't find an animal at this address. Check the link, or browse the collection."
                actions={backButton}
            >
                <Link to="/discover" className={s.button}>
                    Browse animals
                </Link>
            </Page>
        );
    }

    const name = text(animal.Animal) ?? "Unnamed animal";
    const status = text(animal["Conservation Status"]);
    const family = text(animal.Family);

    return (
        <Page
            wide
            title={name}
            actions={backButton}
            meta={
                (family || status) && (
                    <span className="flex flex-wrap items-center gap-stack-sm">
                        {family && <span>{family}</span>}
                        {status && <span className={s.chip}>{status}</span>}
                    </span>
                )
            }
        >
            <AnimalImage
                src={imageOf(animal)}
                alt={name}
                priority
                sizes="(min-width: 1440px) 1160px, (min-width: 768px) calc(100vw - 280px), calc(100vw - 40px)"
                className="aspect-[4/3] md:aspect-auto md:h-[440px] border border-border-subtle rounded-card-mobile md:rounded-card"
            />
            <div className="mt-stack-lg grid items-start gap-stack-lg grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))]">
                <Facts id="animal-profile" title="Profile" rows={PROFILE} animal={animal} />
                <Facts id="animal-measurements" title="Measurements" rows={MEASUREMENTS} animal={animal} />
            </div>
        </Page>
    );
}
