import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "../ui/accordion"; 

export default function CustomAccordion({ items }) {
  return (
    <Accordion type="single" collapsible>
      {items.map((item, idx) => (
        <AccordionItem
          key={idx}
          value={`item-${idx}`}
          className="mb-4 pb-2 border-b border-gray-300 last:border-b-0"
        >
          <AccordionTrigger className="text-left text-[#3F325C] font-semibold text-xl no-underline">
            {item.title}
          </AccordionTrigger>
          <AccordionContent className="bg-[#FAEAD2] text-lg whitespace-pre-line p-3 rounded-md">
            {item.content}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
