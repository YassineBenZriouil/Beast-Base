import { useSyncExternalStore } from "react";

// Theme switching per the YBZ Design System (docs/patterns/theme-switching.md):
// one class, .light on <html>; localStorage key "theme" with dark / light / auto.
// The pre-paint script in index.html applies the stored value before first paint.

const root = () => document.documentElement;

function subscribe(callback) {
    const observer = new MutationObserver(callback);
    observer.observe(root(), { attributes: true, attributeFilter: ["class"] });

    // While the stored setting is "auto", follow the OS live.
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
        let stored = null;
        try {
            stored = localStorage.getItem("theme");
        } catch {
            /* storage blocked */
        }
        if (stored === "auto") applyTheme(media.matches ? "light" : "dark");
    };
    media.addEventListener("change", onChange);

    return () => {
        observer.disconnect();
        media.removeEventListener("change", onChange);
    };
}

const getSnapshot = () =>
    root().classList.contains("light") ? "light" : "dark";

function applyTheme(theme) {
    root().classList.toggle("light", theme === "light");
    document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", theme === "light" ? "#f5f5f7" : "#000000");
}

export function useTheme() {
    const theme = useSyncExternalStore(subscribe, getSnapshot);

    // The toggle cycles dark and light only, and stores the choice explicitly.
    const toggle = () => {
        const next = theme === "light" ? "dark" : "light";
        applyTheme(next);
        try {
            localStorage.setItem("theme", next);
        } catch {
            /* storage blocked: the switch still applies for this visit */
        }
    };

    return { theme, toggle };
}
