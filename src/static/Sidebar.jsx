import { Link, useLocation } from "react-router-dom";
import { NAV_ITEMS } from "./nav";
import { ThemeToggleRow } from "./ThemeToggle";
import Logo from "./Logo";
import { s } from "../utility/styles";

export default function Sidebar() {
    const { pathname } = useLocation();

    return (
        <aside className="hidden md:flex w-sidebar shrink-0 flex-col bg-surface-chrome border-r border-border-default py-8 px-3">
            <Link
                to="/"
                aria-label="Beast Base, home"
                className={`self-start mx-3 mb-6 text-text-secondary rounded-chip transition-colors duration-(--ybz-motion-duration-hover) hover:text-text-primary focus-visible:text-text-primary ${s.focusRing}`}
            >
                <Logo size={20} withWordmark />
            </Link>

            <nav aria-label="Main" className="flex-1 overflow-y-auto">
                <ul className="flex flex-col gap-0.5">
                    {NAV_ITEMS.map(({ to, label, icon, match }) => {
                        const Icon = icon;
                        const active = match(pathname);
                        return (
                            <li key={to}>
                                <Link
                                    to={to}
                                    aria-current={active ? "page" : undefined}
                                    className={`group flex items-center gap-2.5 px-3 py-[0.55rem] rounded-tab text-[0.8rem] tracking-ui transition-colors duration-(--ybz-motion-duration-hover) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring ${
                                        active
                                            ? "bg-state-active text-text-primary font-medium"
                                            : "text-text-muted hover:bg-state-hover hover:text-text-secondary"
                                    }`}
                                >
                                    <Icon
                                        aria-hidden="true"
                                        strokeWidth={1.75}
                                        className={`size-icon-sm ${
                                            active
                                                ? "text-icon-active"
                                                : "text-icon-inactive group-hover:text-text-muted"
                                        }`}
                                    />
                                    {label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div className="mt-auto pt-4">
                <ThemeToggleRow />
            </div>
        </aside>
    );
}
