import { useSyncExternalStore } from "react";

// Theme switching per the YBZ Design System (docs/patterns/theme-switching.md):
// one class, .light on <html>; localStorage key "theme" with dark / light / auto.
// The pre-paint script in index.html applies the stored value before first paint.
//
// The theme lives on the DOM, not in React state: switching flips one class and
// only the two toggle buttons re-render (they read it through useSyncExternalStore).
//
// The 200ms colour fade (motion.duration.theme) is one compositor cross-fade of
// the whole page through the View Transitions API, not per-element CSS
// transitions. Per-element transitions started ~160 colour animations at once on
// Discover (5 per card), each re-running style recalc and repaint every frame,
// and they ran at different speeds (cards 150ms, body 200ms, shell instant).

const root = () => document.documentElement;
const listeners = new Set();
let observer = null;
let media = null;

function readStored() {
    try {
        return localStorage.getItem("theme");
    } catch {
        return null; // storage blocked
    }
}

// While the stored setting is "auto", follow the OS live. One listener for the app.
function onMediaChange() {
    if (readStored() === "auto") setTheme(media.matches ? "light" : "dark");
}

function subscribe(callback) {
    if (listeners.size === 0) {
        observer = new MutationObserver(() => listeners.forEach((l) => l()));
        observer.observe(root(), { attributes: true, attributeFilter: ["class"] });
        media = window.matchMedia("(prefers-color-scheme: light)");
        media.addEventListener("change", onMediaChange);
    }
    listeners.add(callback);

    return () => {
        listeners.delete(callback);
        if (listeners.size === 0) {
            observer.disconnect();
            media.removeEventListener("change", onMediaChange);
        }
    };
}

const getSnapshot = () => (root().classList.contains("light") ? "light" : "dark");

// Flip the class with every CSS transition off, so all colours land in the same
// frame and no per-element transition starts. Reading layout flushes the style
// change while transitions are off; removing the guard afterwards changes no
// colour, so nothing animates.
function swap(theme) {
    const el = root();
    el.classList.add("theme-switching");
    el.classList.toggle("light", theme === "light");
    document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", theme === "light" ? "#f5f5f7" : "#000000");
    void document.body.offsetHeight;
    el.classList.remove("theme-switching");
}

export function setTheme(theme) {
    if (getSnapshot() === theme) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !document.startViewTransition || document.hidden) {
        swap(theme); // instant
        return;
    }
    document.startViewTransition(() => swap(theme));
}

// The toggle cycles dark and light only, and stores the choice explicitly.
export function toggleTheme() {
    const next = getSnapshot() === "light" ? "dark" : "light";
    setTheme(next);
    try {
        localStorage.setItem("theme", next);
    } catch {
        /* storage blocked: the switch still applies for this visit */
    }
}

export function useTheme() {
    const theme = useSyncExternalStore(subscribe, getSnapshot);
    return { theme, toggle: toggleTheme };
}
