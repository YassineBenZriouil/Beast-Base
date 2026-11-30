import { s } from "../../utility/styles";

// A ruled list of label / value pairs: hairline between rows, label left,
// value right in tabular figures, unit in a quieter tone. `rows` is
// [label, value] where value is a string, { value, unit } or null.
export default function DataRows({ rows }) {
    return (
        <dl className={s.ruled}>
            {rows.map(([label, entry]) => (
                <div key={label} className={s.ruledRow}>
                    <dt className={s.rowLabel}>{label}</dt>
                    <dd className={s.figure}>
                        <Value entry={entry} />
                    </dd>
                </div>
            ))}
        </dl>
    );
}

function Value({ entry }) {
    if (!entry) return <span className="text-body text-text-muted">Not recorded</span>;
    if (typeof entry === "string") return entry;
    return (
        <>
            {entry.value}
            {entry.unit && <span className={s.unit}> {entry.unit}</span>}
        </>
    );
}
