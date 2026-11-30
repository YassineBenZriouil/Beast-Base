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
