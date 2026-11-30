import { useMemo, useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DomeGallery from "./DomeGallery";
import SpecimenNo from "../ui/SpecimenNo";
import { imageOf, text } from "../../utility/format";
import { imageSrc } from "../../utility/image";
import { specimenNo } from "../../utility/catalogue";
import { s } from "../../utility/styles";

// The home page's dome of plates: React Bits' DomeGallery fed with catalogue
// photos. Loaded lazily by Home, so the gallery and @use-gesture/react live in
// their own chunk. A deliberate, home-only exception to the motion rules.

const PLATES = 36;
// Hosts with reliable, resizable photos (see utility/image.js).
const GOOD_HOST = /^https?:\/\/(images\.pexels\.com|upload\.wikimedia\.org)\//i;

// A deterministic spread across the catalogue: every k-th animal with a good photo.
function pickPlates(animals) {
    const withPhoto = animals.filter((a) => GOOD_HOST.test(imageOf(a) ?? ""));
    const step = withPhoto.length / PLATES;
    const picked = [];
    for (let i = 0; i < PLATES && i * step < withPhoto.length; i++) {
        picked.push(withPhoto[Math.floor(i * step)]);
    }
    return picked;
}

function useMedia(query) {
    return useSyncExternalStore(
        (notify) => {
            const mq = window.matchMedia(query);
            mq.addEventListener("change", notify);
            return () => mq.removeEventListener("change", notify);
        },
        () => window.matchMedia(query).matches,
        () => false
    );
}

function PlateCaption({ item }) {
    return (
        <div className="mt-stack-md flex items-center gap-stack-lg rounded-control border border-border-subtle bg-surface-chrome py-stack-sm pl-stack-lg pr-stack-sm">
            <div className="flex min-w-0 flex-col">
                <SpecimenNo id={item.id} />
                <span className="truncate text-title text-text-primary">{item.alt}</span>
            </div>
            <Link to={`/animal/${item.id}`} className={s.ghostButton}>
                Open entry
                <ArrowRight aria-hidden="true" strokeWidth={1.75} className={s.icon} />
            </Link>
        </div>
    );
}

export default function DomeHero({ animals }) {
    const reduced = useMedia("(prefers-reduced-motion: reduce)");
    const desktop = useMedia("(min-width: 768px)");

    const plates = useMemo(() => pickPlates(animals), [animals]);
    const images = useMemo(
        () =>
            plates.map((a) => ({
                id: a.id,
                alt: text(a.Animal) ?? "Unnamed animal",
                src: imageSrc(imageOf(a), 330),
                enlargedSrc: imageSrc(imageOf(a), 750),
            })),
        [plates]
    );

    return (
        <>
            <DomeGallery
                images={images}
                overlayBlurColor="var(--c-bg)"
                // The page colour, thinned: fades the dome back in both themes with no hard edge.
                scrimColor="color-mix(in srgb, var(--c-bg) 72%, transparent)"
                grayscale={false}
                imageBorderRadius={desktop ? "var(--ybz-radius-control)" : "var(--ybz-radius-tab)"}
                openedImageBorderRadius="var(--ybz-radius-card)"
                // Sized to the dome's box (Home): a full-height column beside the text on
                // desktop, a band between the text and the specimen on phones. The radius
                // follows the box height, so the dome fills it at any viewport.
                openedImageWidth={desktop ? "min(420px, 52dvh)" : "min(220px, 26dvh)"}
                openedImageHeight={desktop ? "min(420px, 52dvh)" : "min(220px, 26dvh)"}
                fitBasis="height"
                fit={desktop ? 0.85 : 1.4}
                minRadius={desktop ? 560 : 440}
                maxRadius={desktop ? 860 : 560}
                maxVerticalRotationDeg={desktop ? 6 : 3}
                segments={34}
                dragDampening={1}
                inertia={!reduced}
                autoRotateSpeed={reduced ? 0 : 2}
                enlargeTransitionMs={reduced ? 1 : 300}
                renderCaption={(item) => <PlateCaption item={item} />}
            />
            {/* The dome is decorative and pointer-only; screen readers get the same plates as links. */}
            <ul className="sr-only" aria-label="Plates in the gallery">
                {images.map((img) => (
                    <li key={img.id}>
                        <Link to={`/animal/${img.id}`} tabIndex={-1}>
                            {img.alt}, No. {specimenNo(img.id)}
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    );
}
