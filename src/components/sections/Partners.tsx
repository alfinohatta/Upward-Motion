import Image from 'next/image';

const partners = [
  { name: "TechCorp", logo: "https://placehold.co/150x60.png", dataAiHint: "corporate logo" },
  { name: "Innovate Inc.", logo: "https://placehold.co/150x60.png", dataAiHint: "tech logo" },
  { name: "Global Solutions", logo: "https://placehold.co/150x60.png", dataAiHint: "global logo" },
  { name: "Creative Minds", logo: "https://placehold.co/150x60.png", dataAiHint: "creative logo" },
  { name: "Startup Hub", logo: "https://placehold.co/150x60.png", dataAiHint: "startup logo" },
  { name: "Enterprise United", logo: "https://placehold.co/150x60.png", dataAiHint: "enterprise logo" },
];

export default function Partners() {
  return (
    <section id="partners" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Powering the World's Best Teams</h2>
          <p className="max-w-[600px] text-muted-foreground">We're proud to partner with leading companies and startups around the globe.</p>
        </div>
        <div className="mt-10 grid grid-cols-2 items-center justify-center gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((partner) => (
            <div key={partner.name} className="flex justify-center">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={150}
                height={60}
                className="opacity-60 transition-opacity hover:opacity-100"
                data-ai-hint={partner.dataAiHint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
