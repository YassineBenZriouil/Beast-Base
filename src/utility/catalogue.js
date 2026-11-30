// Catalogue helpers: specimen numbers, the IUCN status scale, photo credits and
// the specimen of the day. Pure functions, no data loading.

// "42" -> "042". Ids run 1–489, so three digits cover the catalogue.
export const specimenNo = (id) => String(id ?? "").padStart(3, "0");

// Sentence case for Firestore's title-case labels: "Least Concern" -> "Least concern".
export function sentence(value) {
    if (value === null || value === undefined) return "";
    const str = String(value).trim();
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

// The seven IUCN Red List categories, least to most threatened.
export const STATUS_SCALE = [
    { code: "LC", label: "Least concern" },
    { code: "NT", label: "Near threatened" },
    { code: "VU", label: "Vulnerable" },
    { code: "EN", label: "Endangered" },
    { code: "CR", label: "Critically endangered" },
    { code: "EW", label: "Extinct in the wild" },
    { code: "EX", label: "Extinct" },
];

const BY_LABEL = new Map(STATUS_SCALE.map((step) => [step.label.toLowerCase(), step]));

// Reads a raw "Conservation Status" value.
//   code   the IUCN code, or null when the value is not on the scale
//   group  the name used for filtering and counts ("Extinct", "Not evaluated")
//   label  the full wording for display ("Extinct (around 4,000 years ago)")
export function statusOf(raw) {
    const str = raw === null || raw === undefined ? "" : String(raw).trim();
    if (!str) return { code: null, group: "Not recorded", label: "Not recorded" };
    const label = sentence(str);
    const head = label.replace(/\s*\(.*\)\s*$/, "").toLowerCase();
    const step = BY_LABEL.get(head);
    if (step) return { code: step.code, group: step.label, label };
    return { code: null, group: label, label };
}

// Where a photo comes from, named for the credit line under a plate.
export function photoCredit(url) {
    if (!url) return null;
    let host;
    try {
        host = new URL(url).hostname.toLowerCase();
    } catch {
        return null;
    }
    if (host.endsWith("wikimedia.org")) return "Wikimedia Commons";
    if (host.endsWith("pexels.com")) return "Pexels";
    return host.replace(/^www\./, "");
}

// Days since 1 January 1970 in the viewer's own calendar, so the specimen of
// the day changes at local midnight.
export function localDay(date = new Date()) {
    return Math.floor(
        Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000
    );
}

// Picks one item per day. The same date always gives the same item; a large
// odd multiplier spreads consecutive days across the catalogue.
export function pickForDay(items, date = new Date()) {
    if (!items?.length) return null;
    const day = localDay(date);
    return items[(day * 2654435761) % items.length];
}

// "30 Nov 2026"
export const formatDay = (date = new Date()) =>
    date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
