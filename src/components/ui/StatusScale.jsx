import { STATUS_SCALE, statusOf } from "../../utility/catalogue";

// The seven IUCN Red List categories as a row of segments, least to most
// threatened, with the animal's own category filled. Monochrome: the filled
// segment, the bolder code under it and the written label carry the reading,
// never colour. Values off the scale ("Not evaluated") fill nothing.
export default function StatusScale({ value }) {
    const { code, label } = statusOf(value);
    const position = STATUS_SCALE.findIndex((step) => step.code === code);
    const summary =
        position >= 0
            ? `${label}. Category ${position + 1} of ${STATUS_SCALE.length} on the IUCN Red List scale.`
            : `${label}. Not on the IUCN Red List scale.`;

    return (
        <div>
            <p className="text-title text-text-primary">{label}</p>
            <p className="mt-stack-xs text-caption text-text-muted">
                {position >= 0
                    ? `IUCN Red List, category ${position + 1} of ${STATUS_SCALE.length}`
                    : "Not on the IUCN Red List scale"}
            </p>
            <ol aria-label={summary} className="mt-stack-lg grid grid-cols-7 gap-stack-xs">
                {STATUS_SCALE.map((step) => {
                    const current = step.code === code;
                    return (
                        <li
                            key={step.code}
                            aria-current={current ? "true" : undefined}
                            title={step.label}
                            className="flex flex-col gap-stack-sm"
                        >
                            <span
                                aria-hidden="true"
                                className={`h-1.5 rounded-pill border ${
                                    current
                                        ? "bg-text-primary border-text-primary"
                                        : "border-border-input"
                                }`}
                            />
                            <abbr
                                title={step.label}
                                className={`font-mono text-micro no-underline ${
                                    current ? "text-text-primary" : "text-text-muted"
                                }`}
                            >
                                {step.code}
                            </abbr>
                        </li>
                    );
                })}
            </ol>
            <div aria-hidden="true" className="mt-stack-xs flex justify-between text-caption text-text-muted">
                <span>Least concern</span>
                <span>Extinct</span>
            </div>
        </div>
    );
}
