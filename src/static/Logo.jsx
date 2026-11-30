// Beast Base brand mark: three claw scratches and a B, read as a field-guide stamp.
// Below 18px the mark switches to a 16px-grid cut with two scratches, which stays
// legible where three diagonal strokes would blur together.

const LARGE =
    "M3 17 5 7M6.5 19 9 5M10 17 12 7M15 5v14M15 5h3a3.25 3.25 0 0 1 0 6.5h-3M15 11.5h3.5a3.75 3.75 0 0 1 0 7.5H15";
const SMALL =
    "M1.75 13 3.75 3M5 13 7 3M9 3v10M9 3h2.25a2.25 2.25 0 0 1 0 4.5H9M9 7.5h2.5a2.75 2.75 0 0 1 0 5.5H9";

function Mark({ size }) {
    const small = size < 18;
    return (
        <svg
            width={size}
            height={size}
            viewBox={small ? "0 0 16 16" : "0.6 0 24 24"}
            fill="none"
            stroke="currentColor"
            strokeWidth={small ? 1.5 : 2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
            className="shrink-0"
        >
            <path d={small ? SMALL : LARGE} />
        </svg>
    );
}

export default function Logo({ size = 20, withWordmark = false, className = "" }) {
    if (!withWordmark) {
        return (
            <span className={`inline-flex ${className}`}>
                <Mark size={size} />
            </span>
        );
    }
    return (
        <span className={`inline-flex items-center gap-2 ${className}`}>
            <Mark size={size} />
            <span className="text-app-title uppercase">Beast Base</span>
        </span>
    );
}
