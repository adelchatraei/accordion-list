import AcoData from "./accordion-data";
import AccordionForm from "./accordion-form";

function Accordion() {
    return AcoData.map(({ id, title, content }) => {
        return <AccordionForm key={id} title={title} content={content} />;
    });
}

export default Accordion;
