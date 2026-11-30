import { Link } from "react-router-dom";
import Page from "../static/Page";
import DataRows from "./ui/DataRows";
import { useAnimalCount } from "../utility/useCatalogue";
import { s } from "../utility/styles";

// A short colophon: what the catalogue is, how an entry is set out, where the
// photographs come from and who made it.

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

export default function About() {
    const total = useAnimalCount();

    return (
        <Page title="About" meta="Colophon.">
            <div className="flex flex-col gap-stack-lg">
                <Section id="about-what" title="Beast Base">
                    <p className={s.body}>
                        Beast Base is a field guide to {total ?? "several hundred"} animals.
                        Every entry is set out the same way, with the same measurements in
                        the same order, so any two animals can be compared side by side.
                    </p>
                </Section>

                <Section id="about-entry" title="An entry">
                    <DataRows
                        rows={[
                            ["Number", "No. 001 onwards, in catalogue order"],
                            ["Plate", "One photograph, credited"],
                            ["Measurements", "Height, weight, speed, lifespan, gestation, offspring"],
                            ["Natural history", "Family, diet, social structure, predators, colour"],
                            ["Range and habitat", "Where it is found and what it lives in"],
                            ["Status", "IUCN Red List category, LC to EX"],
                        ]}
                    />
                    <p className={`mt-stack-lg ${s.body}`}>
                        Fields without a figure read “Not recorded”.
                    </p>
                </Section>

                <Section id="about-photos" title="Photographs">
                    <p className={s.body}>
                        Most plates come from{" "}
                        <a
                            href="https://commons.wikimedia.org/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={s.link}
                        >
                            Wikimedia Commons
                        </a>{" "}
                        and{" "}
                        <a
                            href="https://www.pexels.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={s.link}
                        >
                            Pexels
                        </a>
                        , with credit to their photographers under each source’s licence.
                        A few come from other public sources. Each plate names its source
                        in the caption.
                    </p>
                </Section>

                <Section id="about-made" title="Made by">
                    <p className={s.body}>
                        Designed and built by{" "}
                        <a
                            href="https://ybz.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={s.link}
                        >
                            Yassine Ben Zriouil
                        </a>
                        . Set in the system typeface, with numbers in its monospaced cut.
                    </p>
                    <div className="mt-stack-lg flex flex-wrap gap-stack-sm max-xs:flex-col">
                        <Link to="/discover" className={s.button}>
                            Browse the catalogue
                        </Link>
                        <Link to="/search" className={s.ghostButton}>
                            Search
                        </Link>
                    </div>
                </Section>
            </div>
        </Page>
    );
}
