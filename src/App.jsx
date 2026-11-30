import { useEffect, useRef } from "react";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import Sidebar from "./static/Sidebar";
import TabBar from "./static/TabBar";
import Footer from "./static/Footer";
import { ThemeToggleFloating } from "./static/ThemeToggle";
import Home from "./components/Home";
import Discover from "./components/Discover";
import About from "./components/About";
import Search from "./components/search";
import AnimalPage from "./components/ui/AnimalPage";
import NotFound from "./components/NotFound";
import "./index.css";

// App shell (docs/foundations/layout.md): 100dvh, sidebar + scrolling content on
// desktop, content + bottom tab bar on phones. One scroll container: <main>.
function Shell() {
    const mainRef = useRef(null);
    const { pathname } = useLocation();

    // Selecting a page scrolls the content to the top.
    useEffect(() => {
        mainRef.current?.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div className="flex h-dvh flex-col overflow-hidden bg-bg-page md:flex-row">
            <a
                href="#content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-(--ybz-z-palette) focus:rounded-tab focus:bg-surface-card focus:px-3 focus:py-2 focus:text-body focus:text-text-primary focus:outline-2 focus:outline-focus-ring"
            >
                Skip to content
            </a>
            <Sidebar />
            <main
                id="content"
                ref={mainRef}
                tabIndex={-1}
                className="flex-1 overflow-y-auto overscroll-contain outline-none"
            >
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/discover" element={<Discover />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/search" element={<Search />} />
                    <Route path="/animal/:id" element={<AnimalPage />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
                <Footer />
            </main>
            <TabBar />
            <ThemeToggleFloating />
        </div>
    );
}

export default function App() {
    return (
        <Router>
            <Shell />
        </Router>
    );
}
