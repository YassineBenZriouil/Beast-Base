import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Eagle from "../assets/animals/Eagle.jpg";
import Whale from "../assets/animals/Whale.jpg";
import Lion from "../assets/animals/Lion.jpg";
import Tiger from "../assets/animals/Tiger.jpg";
import Deer from "../assets/animals/Deer.jpg";
import { s } from "../utility/styles";

const SLIDES = [
    { image: Eagle, name: "Bald eagle", alt: "A bald eagle perched in a shadowed rock crevice", position: "50% 45%" },
    { image: Whale, name: "Whale", alt: "A whale swimming just below the surface, seen from above", position: "50% 40%" },
    { image: Lion, name: "Lion", alt: "A male lion lying on red earth at dusk", position: "50% 55%" },
    { image: Tiger, name: "Tiger", alt: "A tiger walking towards the camera along a dirt track", position: "50% 35%" },
    { image: Deer, name: "White-tailed deer", alt: "A white-tailed stag standing in a field at sunset", position: "50% 45%" },
];

const INTERVAL_MS = 5000;

const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Carousel() {
    const [active, setActive] = useState(0);
    // Auto-advance is off under reduced motion; the user can still start it.
    const [playing, setPlaying] = useState(() => !prefersReducedMotion());
    // Hover and keyboard focus pause the slideshow while they last.
    const [held, setHeld] = useState(false);

    useEffect(() => {
        if (!playing || held) return;
        const id = setInterval(
            () => setActive((i) => (i + 1) % SLIDES.length),
            INTERVAL_MS
        );
        return () => clearInterval(id);
    }, [playing, held]);

    const go = (delta) => {
        setActive((i) => (i + delta + SLIDES.length) % SLIDES.length);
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
                {SLIDES.map((sl, i) => (
                    <img
                        key={sl.name}
                        src={sl.image}
                        alt={sl.alt}
                        aria-hidden={i === active ? undefined : "true"}
                        loading={i === 0 ? "eager" : "lazy"}
                        decoding="async"
                        style={{ objectPosition: sl.position }}
                        className={`absolute inset-0 size-full object-cover transition-opacity duration-(--ybz-motion-duration-layout) ease-standard ${
                            i === active ? "opacity-100" : "opacity-0"
                        }`}
                    />
                ))}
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
