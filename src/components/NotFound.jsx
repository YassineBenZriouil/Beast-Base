import { Link } from "react-router-dom";
import Page from "../static/Page";
import { s } from "../utility/styles";

export default function NotFound() {
    return (
        <Page title="Page not found" meta="This address doesn't match any page in Beast Base.">
            <Link to="/" className={s.ghostButton}>
                Go to Home
            </Link>
        </Page>
    );
}
