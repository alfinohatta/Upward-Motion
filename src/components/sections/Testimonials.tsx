import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Sarah L.",
    title: "CEO, Tech Innovators",
    quote: "Upward Motion gave us access to a global talent pool we couldn't find anywhere else. We hired an incredible developer in just 48 hours.",
    avatar: "SL",
    image: "https://placehold.co/100x100.png",
    dataAiHint: "professional woman"
  },
  {
    name: "Mike P.",
    title: "Founder, Creative Co.",
    quote: "The platform is intuitive and powerful. We manage all our freelance contracts in one place, which has been a game-changer for our operations.",
    avatar: "MP",
    image: "https://placehold.co/100x100.png",
    dataAiHint: "professional man"
  },
  {
    name: "Jasmine K.",
    title: "Marketing Director, Global Foods",
    quote: "Finding specialized marketing talent for our niche was always a challenge. With Upward Motion, we connected with an expert who transformed our strategy.",
    avatar: "JK",
    image: "https://placehold.co/100x100.png",
    dataAiHint: "professional person"
  },
  {
    name: "Alex D.",
    title: "Project Manager, BuildIt",
    quote: "The collaboration tools are seamless. We were able to manage a complex project with a remote team spread across three continents without a hitch.",
    avatar: "AD",
    image: "https://placehold.co/100x100.png",
    dataAiHint: "project manager"
  },
  {
    name: "Emily R.",
    title: "Freelance Designer",
    quote: "As a freelancer, payment security is crucial. Upward Motion's escrow service gives me the peace of mind to focus on my creative work.",
    avatar: "ER",
    image: "https://placehold.co/100x100.png",
    dataAiHint: "freelance designer"
  },
  {
    name: "David Chen",
    title: "CTO, Future Systems",
    quote: "We needed to scale our engineering team quickly. The platform’s talent matching algorithm found us the perfect candidates in record time.",
    avatar: "DC",
    image: "https://placehold.co/100x100.png",
    dataAiHint: "male engineer"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Testimonials</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Trusted by Leading Companies</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            See what our clients have to say about their experience on our platform.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name}>
              <CardContent className="p-6">
                <p className="mb-4 text-muted-foreground">"{testimonial.quote}"</p>
                <div className="flex items-center">
                  <Avatar>
                    <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.dataAiHint} />
                    <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
