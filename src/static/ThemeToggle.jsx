import { Moon, Sun } from "lucide-react";
import { useTheme } from "../utility/theme";
import { s } from "../utility/styles";

// The label names the mode you switch to: "Light mode" in dark, "Dark mode" in light.

export function ThemeToggleRow() {
    const { theme, toggle } = useTheme();
    const label = theme === "light" ? "Dark mode" : "Light mode";
    const Icon = theme === "light" ? Moon : Sun;

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={label}
            className={`group flex w-full items-center gap-2.5 px-3 py-[0.55rem] rounded-tab text-[0.8rem] tracking-ui text-text-muted cursor-pointer transition-colors duration-(--ybz-motion-duration-hover) hover:bg-state-hover hover:text-text-secondary ${s.focusRing}`}
        >
            <Icon
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-icon-sm text-text-ghost group-hover:text-text-muted"
            />
            {label}
        </button>
    );
}

// Phones: a floating 36px round button above the tab bar.
export function ThemeToggleFloating() {
    const { theme, toggle } = useTheme();
    const label = theme === "light" ? "Dark mode" : "Light mode";
    const Icon = theme === "light" ? Moon : Sun;

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={label}
            title={label}
            className={`md:hidden fixed right-4 z-(--ybz-z-raised) bottom-[calc(var(--ybz-size-tab-bar)+var(--ybz-space-12)+env(safe-area-inset-bottom))] inline-flex size-9 items-center justify-center rounded-pill bg-surface-chrome border border-border-subtle text-text-muted cursor-pointer transition-colors duration-(--ybz-motion-duration-hover) hover:text-text-primary active:bg-state-hover ${s.focusRing}`}
        >
            <Icon aria-hidden="true" strokeWidth={1.75} className="size-icon-button" />
        </button>
    );
}
