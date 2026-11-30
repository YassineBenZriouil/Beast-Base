import { Link } from "react-router-dom";
import Page from "../static/Page";
import { s } from "../utility/styles";

const PROFILE = [
    ["Size", "Height, weight and lifespan"],
    ["Speed", "Top and average speed"],
    ["Family life", "Gestation period, offspring per birth and social structure"],
    ["Ecology", "Habitat, diet, colour and predators"],
    ["Range", "Countries where the animal is found"],
    ["Status", "Conservation status"],
];

export default function About() {
    return (
        <Page title="About" meta="What Beast Base is and how to use it.">
            <div className="flex flex-col gap-stack-lg">
                <section aria-labelledby="about-what" className={s.card}>
                    <h2 id="about-what" className={s.label}>
                        What it is
                    </h2>
                    <p className={s.body}>
                        Beast Base is an encyclopaedia of animals. Each animal has one
                        page with the same facts in the same order, so two animals are
                        easy to compare.
                    </p>
                </section>

                <section aria-labelledby="about-profile" className={s.card}>
                    <h2 id="about-profile" className={s.label}>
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
                </section>

                <section aria-labelledby="about-use" className={s.card}>
                    <h2 id="about-use" className={s.label}>
                        Finding animals
                    </h2>
                    <p className={`${s.body} mb-stack-lg`}>
                        Discover lists every animal and loads more as you scroll.
                        Search finds an animal by name. Photos are hosted on Wikimedia
                        Commons and Pexels.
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
