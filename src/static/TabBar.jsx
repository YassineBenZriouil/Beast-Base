import { Link, useLocation } from "react-router-dom";
import { NAV_ITEMS } from "./nav";

// Phones only (below 768px). Same registry as the sidebar.
export default function TabBar() {
    const { pathname } = useLocation();

    return (
        <nav
            aria-label="Main"
            className="md:hidden shrink-0 z-(--ybz-z-tab-bar) bg-surface-chrome border-t border-border-default pb-[env(safe-area-inset-bottom)]"
        >
            <ul className="flex">
                {NAV_ITEMS.map(({ to, label, icon, match }) => {
                        const Icon = icon;
                    const active = match(pathname);
                    return (
                        <li key={to} className="flex-1">
                            <Link
                                to={to}
                                aria-current={active ? "page" : undefined}
                                className={`flex min-h-tab-bar flex-col items-center justify-center gap-[3px] outline-none active:bg-state-hover focus-visible:bg-state-hover ${
                                    active ? "text-text-primary" : "text-text-ghost"
                                }`}
                            >
                                <Icon aria-hidden="true" strokeWidth={1.75} className="size-icon-md" />
                                <span className="text-tab-bar max-w-tab-bar-label truncate">
                                    {label}
                                </span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
