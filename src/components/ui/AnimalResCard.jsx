import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import AnimalImage from "./AnimalImage";
import SpecimenNo from "./SpecimenNo";
import { imageOf, text } from "../../utility/format";

// One search result row: specimen number, thumbnail, name, family and range.
// The whole row is a link.
export default function AnimalResCard({ animal }) {
    const name = text(animal.Animal) ?? "Unnamed animal";
    const meta = [text(animal.Family), text(animal["Countries Found"])]
        .filter(Boolean)
        .join(" · ");

    return (
        <Link
            to={`/animal/${animal.id}`}
            className={`group flex items-center gap-stack-md px-stack-md py-stack-md md:px-stack-lg min-h-touch-target transition-colors duration-(--ybz-motion-duration-hover) hover:bg-state-hover active:bg-state-active focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring`}
        >
            <SpecimenNo id={animal.id} className="shrink-0 max-xs:hidden" />
            <AnimalImage
                src={imageOf(animal)}
                sizes="48px"
                maxWidth={330}
                className="size-12 shrink-0 rounded-tab"
                compact
            />
            <div className="min-w-0 flex-1">
                <p className="text-title text-text-primary truncate">{name}</p>
                {meta && (
                    <p className="mt-stack-xs text-caption text-text-muted truncate group-hover:text-text-secondary">
                        {meta}
                    </p>
                )}
            </div>
            <ChevronRight
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-icon-button shrink-0 text-icon-inactive group-hover:text-text-muted"
            />
        </Link>
    );
}
