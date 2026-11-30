import { Link } from "react-router-dom";
import Page from "../static/Page";
import { s } from "../utility/styles";

export default function NotFound() {
    return (
        <Page
            title="Page not found"
            meta="No page or catalogue entry matches this address. Check the link, or start from the cover."
        >
            <div className="flex flex-wrap gap-stack-sm max-xs:flex-col">
                <Link to="/" className={s.button}>
                    Go to Home
                </Link>
                <Link to="/discover" className={s.ghostButton}>
                    Browse the catalogue
                </Link>
            </div>
        </Page>
    );
}
