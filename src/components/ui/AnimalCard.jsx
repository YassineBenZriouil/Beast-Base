import { memo } from "react";
import { Link } from "react-router-dom";
import AnimalImage from "./AnimalImage";
import { imageOf, text, withUnit } from "../../utility/format";
import { s } from "../../utility/styles";

// Interactive card: the whole card is one link. Hover lifts the edge to
// border-input; pressed fills state-active (docs/components/card.md).
function AnimalCard({ animal }) {
    const name = text(animal.Animal) ?? "Unnamed animal";
    const meta = [text(animal.Diet), withUnit(animal["Lifespan (years)"], "years")]
        .filter(Boolean)
        .join(" · ");

    return (
        <Link
            to={`/animal/${animal.id}`}
            className={`group flex h-full flex-col overflow-hidden bg-surface-card border border-border-subtle rounded-card-mobile md:rounded-card transition-colors duration-(--ybz-motion-duration-hover) hover:border-border-input active:bg-state-active ${s.focusRing}`}
        >
            <AnimalImage src={imageOf(animal)} className="aspect-[4/3]" />
            <div className="flex flex-col gap-stack-xs px-stack-md py-stack-md md:px-stack-lg">
                <h2 className="text-title text-text-primary truncate">{name}</h2>
                {meta && (
                    <p className="text-caption text-text-muted truncate">{meta}</p>
                )}
            </div>
        </Link>
    );
}

export default memo(AnimalCard);
