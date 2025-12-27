import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQAccordion = ({ faqs }) => {
  return (
    <Accordion type="single" collapsible className="space-y-3">
      {faqs.map((faq) => (
        <AccordionItem
          key={faq.id}
          value={`faq-${faq.id}`}
          className="bg-card border border-border/50 rounded-xl px-6 data-[state=open]:shadow-md transition-shadow"
        >
          <AccordionTrigger className="text-left font-medium hover:text-primary hover:no-underline py-4">
            {faq.pertanyaan}
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground pb-4">
            {faq.jawaban}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default FAQAccordion;
