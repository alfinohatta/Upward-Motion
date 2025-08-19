import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

const collections = [
  {
    title: "AI & Machine Learning Experts",
    description: "Top-tier talent for your most ambitious AI projects.",
    image: "https://placehold.co/400x300.png",
    dataAiHint: "artificial intelligence"
  },
  {
    title: "E-commerce Specialists",
    description: "Build and scale your online store with proven experts.",
    image: "https://placehold.co/400x300.png",
    dataAiHint: "ecommerce shopping"
  },
  {
    title: "Game Developers",
    description: "Create immersive worlds and engaging gameplay.",
    image: "https://placehold.co/400x300.png",
    dataAiHint: "game development"
  },
];

export default function Collections() {
  return (
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm shadow-md">Talent Collections</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Curated for Your Needs</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Discover collections of top independent talent who can help you achieve your business goals.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-3 [perspective:1000px]">
          {collections.map((collection, index) => (
            <Card key={collection.title} className="overflow-hidden group transition-all duration-500 hover:shadow-2xl hover:shadow-primary/30 hover:!opacity-100 even:hover:[transform:rotateY(-20deg)_translateZ(40px)] odd:hover:[transform:rotateY(20deg)_translateZ(40px)]" style={{ transformStyle: 'preserve-3d', transitionDelay: `${index * 100}ms` }}>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <Image
                src={collection.image}
                alt={collection.title}
                width={400}
                height={300}
                className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-125"
                data-ai-hint={collection.dataAiHint}
              />
              <CardContent className="p-6 relative [transform:translateZ(40px)]">
                <h3 className="text-lg font-bold">{collection.title}</h3>
                <p className="text-sm text-muted-foreground">{collection.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
