// import AcoData from "./accordion-data";
// import AccordionForm from "./accordion-form";

// function Accordion() {
//     return AcoData.map(({ id, title, content }) => {
//         return <AccordionForm key={id} title={title} content={content} />;
//     });
// }

// export default Accordion;

import { useState } from "react";
import AcoData from "./accordion-data";
import AccordionForm from "./accordion-form";

function Accordion() {
    const [openId, SetOpenId] = useState(null);

    function handleState(id) {
        SetOpenId(openId === id ? null : id);
    }

    return AcoData.map(({ id, title, content }) => {
        return (
            <AccordionForm
                key={id}
                title={title}
                content={content}
                isOpen={openId === id}
                onState={() => handleState(id)}
            />
        );
    });
}

export default Accordion;
