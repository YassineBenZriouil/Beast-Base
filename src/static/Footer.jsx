import { s } from "../utility/styles";

const year = new Date().getFullYear();

// Pinned to the bottom-right corner on every page. On phones it sits just
// above the tab bar. The in-flow spacer keeps the last row of content from
// ending up underneath it.
export default function Footer() {
    return (
        <>
            <div aria-hidden="true" className="h-12 shrink-0" />
            <footer className="fixed right-3 md:right-4 bottom-[calc(var(--ybz-size-tab-bar)+var(--ybz-space-2)+env(safe-area-inset-bottom))] md:bottom-4 z-(--ybz-z-raised) rounded-tab bg-surface-chrome border border-border-subtle px-3 py-1">
                <p className="flex items-center gap-x-2 whitespace-nowrap text-caption text-text-muted">
                    <span>© {year} Beast Base</span>
                    <span aria-hidden="true">·</span>
                    <span>
                        Made by{" "}
                        <a
                            href="https://ybz.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={s.link}
                        >
                            Yassine Ben Zriouil
                        </a>
                    </span>
                </p>
            </footer>
        </>
    );
}
