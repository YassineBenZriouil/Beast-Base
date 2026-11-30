import { memo } from "react";
import { Link } from "react-router-dom";
import AnimalImage from "./AnimalImage";
import SpecimenNo from "./SpecimenNo";
import { imageOf, text, withUnit } from "../../utility/format";
import { sentence, statusOf } from "../../utility/catalogue";
import { s } from "../../utility/styles";

// Rendered card widths in the Discover grid: two columns on phones
// (20px gutters, 12px gap); from 768px auto-fill columns of at least 220px
// beside the 200px sidebar, which top out near 340px (two columns at 768–971px)
// and 300px (three or four columns from 972px).
const CARD_SIZES = "(min-width: 972px) 300px, (min-width: 768px) 340px, calc(50vw - 26px)";

// Interactive card: the whole card is one link. Hover lifts the edge to
// border-input; pressed fills state-active (docs/components/card.md).
// `priority` loads the photo eagerly at high priority (first visible cards).
function AnimalCard({ animal, priority = false }) {
    const name = text(animal.Animal) ?? "Unnamed animal";
    const meta = [text(animal.Diet) && sentence(animal.Diet), withUnit(animal["Lifespan (years)"], "years")]
        .filter(Boolean)
        .join(" · ");
    const status = statusOf(animal["Conservation Status"]);

    return (
        <Link
            to={`/animal/${animal.id}`}
            className={`group flex h-full flex-col overflow-hidden bg-surface-card border border-border-subtle rounded-card-mobile md:rounded-card transition-colors duration-(--ybz-motion-duration-hover) hover:border-border-input active:bg-state-active ${s.focusRing}`}
        >
            <AnimalImage
                src={imageOf(animal)}
                sizes={CARD_SIZES}
                maxWidth={960}
                priority={priority}
                className="aspect-[4/3]"
            />
            <div className="flex flex-col gap-stack-xs px-stack-md py-stack-md md:px-stack-lg">
                <p className="flex items-baseline justify-between gap-stack-sm">
                    <SpecimenNo id={animal.id} />
                    {status.code && (
                        <abbr title={status.label} className={`${s.specimen} no-underline`}>
                            {status.code}
                        </abbr>
                    )}
                </p>
                <h2 className="text-title text-text-primary truncate">{name}</h2>
                {meta && (
                    <p className="text-caption text-text-muted truncate">{meta}</p>
                )}
            </div>
        </Link>
    );
}

export default memo(AnimalCard);
