// import { useState } from "react";
// import chevronClose from "../assets/image/chevron.svg";

// function AccordionForm({ title, content }) {
//     const [isOpen, SetIsOpen] = useState(false);

//     function handleCaption() {
//         return SetIsOpen(!isOpen);
//     }

//     return (
//         <div onClick={handleCaption} className="border-b border-gray-400 p-2.5">
//             <div className="flex justify-between will-change-auto mb-3 cursor-pointer">
//                 <h2 className="text-white">{title}</h2>
//                 <img
//                     src={chevronClose}
//                     alt="more"
//                     className={`w-4
//     transition-transform duration-500 ease-in-out
//     ${isOpen ? "-rotate-90" : "rotate-0"}
//   `}
//                 />
//             </div>
//             <div
//                 className={`
//     overflow-hidden
//     transition-all duration-600 ease-in-out
//     ${isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}
//   `}
//             >
//                 <p className="py-2 text-orange-200">{content}</p>
//             </div>
//         </div>
//     );
// }

// export default AccordionForm;

import chevronClose from "../assets/image/chevron.svg";

function AccordionForm({ title, content, isOpen, onState }) {
    return (
        <div onClick={onState} className="border-b border-gray-400 p-2.5">
            <div className="flex justify-between will-change-auto mb-3 cursor-pointer">
                <h2 className="text-white">{title}</h2>
                <img
                    src={chevronClose}
                    alt="more"
                    className={`w-4
    transition-transform duration-500 ease-in-out
    ${isOpen ? "-rotate-90" : "rotate-0"}
  `}
                />
            </div>
            <div
                className={`
    overflow-hidden
    transition-all duration-600 ease-in-out
    ${isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}
  `}
            >
                <p className="py-2 text-orange-200">{content}</p>
            </div>
        </div>
    );
}

export default AccordionForm;
