import { Compass, House, Info, Search } from "lucide-react";

// One registry for the sidebar and the bottom tab bar, so they never disagree.
export const NAV_ITEMS = [
    { to: "/", label: "Home", icon: House, match: (p) => p === "/" },
    {
        to: "/discover",
        label: "Discover",
        icon: Compass,
        match: (p) => p.startsWith("/discover") || p.startsWith("/animal"),
    },
    { to: "/search", label: "Search", icon: Search, match: (p) => p.startsWith("/search") },
    { to: "/about", label: "About", icon: Info, match: (p) => p.startsWith("/about") },
];
