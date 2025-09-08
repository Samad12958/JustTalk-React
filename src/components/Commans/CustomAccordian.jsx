// import React from "react";
// import {
//   Accordion,
//   AccordionItem,
//   AccordionTrigger,
//   AccordionContent,
// } from "../ui/accordion"; 

// export default function CustomAccordion({ items }) {
//   return (
//     <Accordion type="single" collapsible>
//       {items.map((item, idx) => (
//         <AccordionItem
//           key={idx}
//           value={`item-${idx}`}
//           className="mb-4 pb-2 border-b border-gray-300 last:border-b-0"
//         >
//           <AccordionTrigger className="text-left text-[#3F325C] font-semibold text-xl no-underline">
//             {item.title}
//           </AccordionTrigger>
//           <AccordionContent className="bg-[#FAEAD2] text-lg whitespace-pre-line p-3 rounded-md">
//             {item.content}
//           </AccordionContent>
//         </AccordionItem>
//       ))}
//     </Accordion>
//   );
// }





import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "../ui/accordion";

export default function CustomAccordion({ items, isPricing = false }) {
  return (
    <Accordion type="single" collapsible>
      {items.map((item, idx) => (
        <AccordionItem
          key={idx}
          value={`item-${idx}`}
          className={
            isPricing
              ? "mb-3 rounded-xl overflow-hidden border border-transparent last:mb-0"
              : "mb-4 pb-2 border-b border-gray-300 last:border-b-0"
          }
        >
          {/* ----------  PRICING MODE  ---------- */}
          {isPricing ? (
            <>
              {/* first item highlighted */}
              <div
                className={
                  idx === 0
                    ? "bg-[#3F325C] text-white"
                    : "bg-white text-[#3F325C]"
                }
              >
                <AccordionTrigger className="w-full text-left font-semibold text-base md:text-lg px-4 py-3 no-underline">
                  {item.title}
                </AccordionTrigger>
                <AccordionContent className=" text-sm md:text-base whitespace-pre-line px-4 py-3">
                  {item.content}
                </AccordionContent>
              </div>
            </>
          ) : (
            <>
              {/* ----------  DEFAULT MODE  ---------- */}
              <AccordionTrigger className="text-left text-[#3F325C] font-semibold text-xl no-underline">
                {item.title}
              </AccordionTrigger>
              <AccordionContent className="text-lg whitespace-pre-line p-3 rounded-md">
                {item.content}
              </AccordionContent>
            </>
          )}
        </AccordionItem>
      ))}
    </Accordion>
  );
}