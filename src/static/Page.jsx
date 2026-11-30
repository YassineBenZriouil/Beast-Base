import { useEffect } from "react";
import { s } from "../utility/styles";

// Content panel with the standard page anatomy: headline, optional one-line meta,
// then the page's cards. `wide` uses the 1160px multi-column width. `kicker` is a
// short line set above the headline (a specimen number, a catalogue line).
export default function Page({ title, docTitle, kicker, meta, actions, wide = false, children }) {
    const documentTitle = docTitle ?? title;

    useEffect(() => {
        document.title = documentTitle ? `${documentTitle} · Beast Base` : "Beast Base";
    }, [documentTitle]);

    return (
        <div className={s.panel}>
            <div className={wide ? s.columnWide : s.column}>
                {actions && <div className="mb-stack-lg">{actions}</div>}
                {title && (
                    <header className={s.pageHeader}>
                        {kicker && <div className="mb-stack-sm">{kicker}</div>}
                        <h1 className={s.headline}>{title}</h1>
                        {meta && <div className={s.meta}>{meta}</div>}
                    </header>
                )}
                {children}
            </div>
        </div>
    );
}
