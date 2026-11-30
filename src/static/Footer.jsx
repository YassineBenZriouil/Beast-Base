import { s } from "../utility/styles";

const year = new Date().getFullYear();

export default function Footer() {
    return (
        <footer className="px-panel-x-mobile md:px-panel-x pb-panel-bottom-mobile md:pb-12">
            <div className={s.columnWide}>
                <p className="flex flex-wrap gap-x-2 text-caption text-text-muted">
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
            </div>
        </footer>
    );
}
