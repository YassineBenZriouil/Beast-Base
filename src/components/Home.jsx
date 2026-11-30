import { Link } from "react-router-dom";
import Carousel from "../static/Carousel";
import Page from "../static/Page";
import { s } from "../utility/styles";

const PROFILE = [
    ["Size", "Height, weight and lifespan"],
    ["Speed", "Top and average speed"],
    ["Family life", "Gestation, offspring and social structure"],
    ["Ecology", "Habitat, diet and predators"],
    ["Range", "Countries where it lives"],
    ["Status", "Conservation status"],
];

export default function Home() {
    return (
        <Page
            wide
            title="Beast Base"
            docTitle=""
            meta="An encyclopaedia of animals: where they live, what they eat, and how big and fast they get."
        >
            <div className="grid items-start gap-stack-lg grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))]">
                <Carousel />

                <section aria-labelledby="home-profile" className={s.card}>
                    <h2 id="home-profile" className={s.label}>
                        Every profile includes
                    </h2>
                    <dl className="flex flex-col gap-stack-lg">
                        {PROFILE.map(([label, value]) => (
                            <div key={label} className={s.row}>
                                <dt className={s.rowLabel}>{label}</dt>
                                <dd className={s.rowValue}>{value}</dd>
                            </div>
                        ))}
                    </dl>
                    <div role="separator" className={`${s.divider} my-stack-xl`} />
                    <p className={`${s.body} mb-stack-lg`}>
                        From whales to eagles, each animal gets one page with the
                        same facts in the same place.
                    </p>
                    <div className="flex flex-wrap gap-stack-sm max-xs:flex-col">
                        <Link to="/discover" className={s.button}>
                            Browse animals
                        </Link>
                        <Link to="/search" className={s.ghostButton}>
                            Search by name
                        </Link>
                    </div>
                </section>
            </div>
        </Page>
    );
}
