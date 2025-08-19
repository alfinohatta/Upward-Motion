import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "How does Upward Motion ensure talent quality?",
    answer: "We use a multi-step vetting process that includes portfolio reviews, skill tests, and interviews. Our platform's review and rating system also provides transparency and helps clients make informed decisions."
  },
  {
    question: "What are the fees for clients?",
    answer: "Posting a job and reviewing proposals is free. A small marketplace fee is applied to all payments made to talent. For larger organizations, our Enterprise plan offers custom pricing and features."
  },
  {
    question: "How do I get paid as a talent?",
    answer: "We offer multiple secure payment options, including direct deposit, PayPal, and wire transfer. Funds are held in escrow and released upon project milestones or completion, ensuring you're paid for your work."
  },
  {
    question: "Can I hire for both short-term projects and long-term positions?",
    answer: "Absolutely. Our platform is flexible to support all types of work arrangements, from hourly projects and fixed-price contracts to full-time contract-to-hire roles."
  },
  {
    question: "What happens if there is a dispute between a client and a talent?",
    answer: "Upward Motion provides dispute resolution services to help mediate any disagreements. Our dedicated team will review the case and work with both parties to reach a fair outcome."
  },
  {
    question: "Are there any resources to help me succeed on the platform?",
    answer: "Yes, we offer a rich library of resources, including webinars, articles, and skill-building courses to help both clients and talent maximize their success on Upward Motion."
  },
  {
    question: "How is my intellectual property protected?",
    answer: "You retain all rights to your intellectual property. Our terms of service include robust IP protection clauses, and we recommend using our secure messaging system to share files and information."
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm shadow-md">FAQ</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Frequently Asked Questions</h2>
        </div>
        <div className="mx-auto max-w-3xl py-12">
          <Accordion type="single" collapsible className="w-full space-y-2">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b-0 rounded-lg bg-secondary/30 transition-all hover:bg-secondary/50 focus-within:ring-2 focus-within:ring-primary/50">
                <AccordionTrigger className="text-lg text-left px-6 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground px-6">
                  <p className="border-l-2 border-primary pl-4">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
