// Display helpers for animal fields. Values come from Firestore as numbers or
// strings ("10-15", "Unknown"); arrays are joined.

const EMPTY = new Set(["", "unknown", "n/a", "na", "none", "-", "null", "undefined"]);

export function isEmpty(value) {
    if (value === null || value === undefined) return true;
    if (Array.isArray(value)) return value.length === 0;
    return EMPTY.has(String(value).trim().toLowerCase());
}

export function text(value) {
    if (isEmpty(value)) return null;
    if (Array.isArray(value)) return value.join(", ");
    // Numeric ranges read better with an en dash: 10-15 -> 10–15.
    return String(value).trim().replace(/(\d)\s*-\s*(\d)/g, "$1–$2");
}

export function withUnit(value, unit) {
    if (isEmpty(value)) return null;
    if (typeof value === "number") {
        return `${value.toLocaleString("en-GB", { maximumFractionDigits: 2 })} ${unit}`.trim();
    }
    const t = text(value);
    // Leave values that already carry words (a unit, "Varies") alone.
    return /[a-z]/i.test(t) ? t : `${t} ${unit}`.trim();
}

export const imageOf = (animal) => animal?.imageUrl || animal?.ImgUrl || null;

// A measurement split into number and unit, so the unit can be set in a
// quieter tone: { value: "1,000", unit: "kg" }. Values that already carry
// words ("Varies") come back without a unit. Null when nothing is recorded.
export function measure(value, unit = "") {
    if (isEmpty(value)) return null;
    if (typeof value === "number") {
        return {
            value: value.toLocaleString("en-GB", { maximumFractionDigits: 2 }),
            unit,
        };
    }
    const t = text(value);
    return /[a-z]/i.test(t) ? { value: t, unit: "" } : { value: t, unit };
}
