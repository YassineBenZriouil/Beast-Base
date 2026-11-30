import { useEffect, useReducer, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Eagle from "../assets/animals/Eagle.webp";
import EagleSmall from "../assets/animals/Eagle-640.webp";
import Whale from "../assets/animals/Whale.webp";
import WhaleSmall from "../assets/animals/Whale-640.webp";
import Lion from "../assets/animals/Lion.webp";
import LionSmall from "../assets/animals/Lion-640.webp";
import Tiger from "../assets/animals/Tiger.webp";
import TigerSmall from "../assets/animals/Tiger-640.webp";
import Deer from "../assets/animals/Deer.webp";
import DeerSmall from "../assets/animals/Deer-640.webp";
import { s } from "../utility/styles";

// Photos are pre-cropped to the 4:3 frame and stored as WebP at two widths
// (about 1070px and 640px); `sizes` matches the carousel's rendered width.
const SLIDES = [
    { image: Eagle, small: EagleSmall, width: 1200, name: "Bald eagle", alt: "A bald eagle perched in a shadowed rock crevice" },
    { image: Whale, small: WhaleSmall, width: 1107, name: "Whale", alt: "A whale swimming just below the surface, seen from above" },
    { image: Lion, small: LionSmall, width: 1068, name: "Lion", alt: "A male lion lying on red earth at dusk" },
    { image: Tiger, small: TigerSmall, width: 1067, name: "Tiger", alt: "A tiger walking towards the camera along a dirt track" },
    { image: Deer, small: DeerSmall, width: 1071, name: "White-tailed deer", alt: "A white-tailed stag standing in a field at sunset" },
];

// One column below 1112px (full content width), two columns above it.
const SIZES = "(min-width: 1112px) 572px, (min-width: 768px) calc(100vw - 280px), calc(100vw - 40px)";

// Only the active slide and the one after it are fetched; the rest load as
// the slideshow reaches them. `seen` is a bitmask of slides with a src.
const reach = (seen, i) => seen | (1 << i) | (1 << ((i + 1) % SLIDES.length));
const step = ({ active, seen }, delta) => {
    const next = (active + delta + SLIDES.length) % SLIDES.length;
    return { active: next, seen: reach(seen, next) };
};

const INTERVAL_MS = 5000;

const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Carousel() {
    const [{ active, seen }, move] = useReducer(step, { active: 0, seen: reach(0, 0) });
    // Auto-advance is off under reduced motion; the user can still start it.
    const [playing, setPlaying] = useState(() => !prefersReducedMotion());
    // Hover and keyboard focus pause the slideshow while they last.
    const [held, setHeld] = useState(false);

    useEffect(() => {
        if (!playing || held) return;
        const id = setInterval(() => move(1), INTERVAL_MS);
        return () => clearInterval(id);
    }, [playing, held]);

    const go = (delta) => {
        move(delta);
        setPlaying(false);
    };

    const slide = SLIDES[active];
    const PlayIcon = playing ? Pause : Play;

    return (
        <section
            aria-roledescription="carousel"
            aria-label="Featured animals"
            onMouseEnter={() => setHeld(true)}
            onMouseLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false);
            }}
            className="overflow-hidden bg-surface-card border border-border-subtle rounded-card-mobile md:rounded-card"
        >
            <div className="relative aspect-[4/3] bg-bg-recessed">
                {SLIDES.map((sl, i) =>
                    seen & (1 << i) ? (
                        <img
                            key={sl.name}
                            src={sl.image}
                            srcSet={`${sl.small} 640w, ${sl.image} ${sl.width}w`}
                            sizes={SIZES}
                            width={sl.width}
                            height={Math.round((sl.width * 3) / 4)}
                            alt={sl.alt}
                            aria-hidden={i === active ? undefined : "true"}
                            loading={i === 0 ? "eager" : "lazy"}
                            fetchPriority={i === 0 ? "high" : "low"}
                            decoding="async"
                            className={`absolute inset-0 size-full object-cover transition-opacity duration-(--ybz-motion-duration-layout) ease-standard ${
                                i === active ? "opacity-100" : "opacity-0"
                            }`}
                        />
                    ) : null
                )}
            </div>

            <div className="flex items-center justify-between gap-stack-md px-stack-md py-stack-sm md:px-stack-lg">
                <p
                    aria-live={playing && !held ? "off" : "polite"}
                    aria-atomic="true"
                    className="min-w-0 truncate text-body text-text-muted"
                >
                    <span className="font-medium text-text-primary">{slide.name}</span>
                    <span className="tabular-nums">
                        {" · "}
                        {active + 1} of {SLIDES.length}
                    </span>
                </p>
                <div className="flex shrink-0 items-center gap-stack-xs">
                    <button
                        type="button"
                        onClick={() => go(-1)}
                        aria-label="Previous animal"
                        title="Previous animal"
                        className={s.iconButton}
                    >
                        <ChevronLeft aria-hidden="true" strokeWidth={1.75} className={s.icon} />
                    </button>
                    <button
                        type="button"
                        onClick={() => setPlaying((p) => !p)}
                        aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                        title={playing ? "Pause slideshow" : "Play slideshow"}
                        className={s.iconButton}
                    >
                        <PlayIcon aria-hidden="true" strokeWidth={1.75} className={s.icon} />
                    </button>
                    <button
                        type="button"
                        onClick={() => go(1)}
                        aria-label="Next animal"
                        title="Next animal"
                        className={s.iconButton}
                    >
                        <ChevronRight aria-hidden="true" strokeWidth={1.75} className={s.icon} />
                    </button>
                </div>
            </div>
        </section>
    );
}
