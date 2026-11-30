import { specimenNo } from "../../utility/catalogue";
import { s } from "../../utility/styles";

// "No. 042": the catalogue number every entry carries, in mono with tabular figures.
export default function SpecimenNo({ id, className = "" }) {
    return (
        <span className={`${s.specimen} ${className}`}>
            <span className="sr-only">Number </span>
            <span aria-hidden="true">No. </span>
            {specimenNo(id)}
        </span>
    );
}
