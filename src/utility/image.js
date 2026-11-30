// Sized image URLs for animal photos. Firestore stores full-size originals
// (Pexels photos of 5–15 MB, Wikimedia originals, assorted news and zoo sites),
// so every photo is requested at the width it is shown at:
//   Pexels     -> its own resizer: ?auto=compress&cs=tinysrgb&w=<w>
//   Wikimedia  -> a /thumb/ URL at one of Wikimedia's standard widths
//   other host -> the wsrv.nl resizing proxy (WebP, q75, never upscaled)
// AnimalImage falls back to the raw URL if a sized one fails to load.

// Widths offered in srcset. Wikimedia only caches (and no longer renders on
// demand) its standard thumbnail steps, so its candidates snap to those.
const WIDTHS = [160, 330, 500, 750, 960, 1280, 1920];
const WIKIMEDIA_STEPS = [250, 330, 500, 960, 1280, 1920];
// Largest width requested when the original's width is unknown.
const MAX_UNKNOWN = 1280;

const PEXELS = /^https?:\/\/images\.pexels\.com\/photos\//i;
// upload.wikimedia.org/wikipedia/<project>/[thumb/]<a>/<ab>/<File>[/<w>px-<thumb name>]
const WIKIMEDIA =
    /^https?:\/\/upload\.wikimedia\.org\/wikipedia\/([^/]+)\/(thumb\/)?([0-9a-f])\/([0-9a-f]{2})\/([^/?#]+)(?:\/([^/?#]+))?$/i;
const RASTER = /\.(jpe?g|png|gif|webp)$/i;
const TIFF = /\.tiff?$/i;
const SVG = /\.svg$/i;

function parse(url) {
    try {
        return new URL(url);
    } catch {
        return null;
    }
}

function pexels(url, width) {
    const u = parse(url);
    if (!u) return url;
    return `${u.origin}${u.pathname}?auto=compress&cs=tinysrgb&w=${width}`;
}

// Returns a function width -> URL plus the widest width it can serve, or null
// for Wikimedia URLs it does not understand (left untouched).
function wikimedia(url) {
    const m = url.match(WIKIMEDIA);
    if (!m) return null;
    const [, project, thumb, a, ab, file, thumbName] = m;

    let max = MAX_UNKNOWN;
    let tail = file; // the thumbnail name after "<w>px-"
    if (thumb) {
        // Only plain "<w>px-<name>" thumbs; page/lang/lossy variants stay as they are.
        const t = thumbName?.match(/^(\d+)px-(.+)$/);
        if (!t) return null;
        // An existing thumb proves the original is at least that wide.
        max = Number(t[1]);
        tail = t[2];
        if (TIFF.test(file)) return null;
    } else if (thumbName) {
        return null;
    }

    let name;
    if (RASTER.test(file)) {
        name = (w) => `${w}px-${tail}`;
    } else if (SVG.test(file)) {
        // SVG renders to PNG at any size, so there is no width cap.
        max = Infinity;
        name = (w) => `${w}px-${thumb ? tail : `${file}.png`}`;
    } else if (TIFF.test(file)) {
        name = (w) => `lossy-page1-${w}px-${file}.jpg`;
    } else {
        return null;
    }

    const base = `https://upload.wikimedia.org/wikipedia/${project}/thumb/${a}/${ab}/${file}/`;
    return { max, at: (w) => base + name(w) };
}

// The smallest standard step at least `width` wide, but never above `max`
// (then the largest step that fits). Wikimedia answers 400 for other widths.
function snapWikimedia(width, max) {
    const fits = WIKIMEDIA_STEPS.filter((s) => s <= max);
    if (fits.length === 0) return WIKIMEDIA_STEPS[0];
    return fits.find((s) => s >= width) ?? fits.at(-1);
}

function proxy(url, width) {
    // &we: never enlarge past the original.
    return `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=${width}&we&output=webp&q=75`;
}

// Hosts whose own URLs are already small or that cannot be proxied.
function skip(url) {
    const u = parse(url);
    return !u || !/^https?:$/.test(u.protocol);
}

// One URL for `url` at about `width` CSS pixels wide (device pixels, really).
export function imageSrc(url, width = 960) {
    if (!url || skip(url)) return url || null;
    if (PEXELS.test(url)) return pexels(url, width);
    if (/^https?:\/\/upload\.wikimedia\.org\//i.test(url)) {
        const wm = wikimedia(url);
        return wm ? wm.at(snapWikimedia(width, wm.max)) : url;
    }
    return proxy(url, width);
}

// A srcset string for `url` covering widths up to `maxWidth`, or undefined
// when the host cannot be resized.
export function imageSrcSet(url, maxWidth = 1920) {
    if (!url || skip(url)) return undefined;
    const widths = WIDTHS.filter((w) => w <= maxWidth);

    if (PEXELS.test(url)) return widths.map((w) => `${pexels(url, w)} ${w}w`).join(", ");

    if (/^https?:\/\/upload\.wikimedia\.org\//i.test(url)) {
        const wm = wikimedia(url);
        if (!wm) return undefined;
        const steps = [...new Set(widths.map((w) => snapWikimedia(w, Math.min(wm.max, maxWidth))))];
        return steps.map((w) => `${wm.at(w)} ${w}w`).join(", ");
    }

    // The proxy only shrinks, so a wide candidate for a small original is harmless.
    return widths
        .filter((w) => w <= MAX_UNKNOWN)
        .map((w) => `${proxy(url, w)} ${w}w`)
        .join(", ");
}
