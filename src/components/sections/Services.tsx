import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, PenTool, BarChart2, MessageSquare, Briefcase, Settings, ArrowRight } from "lucide-react";

const services = [
  {
    icon: <Code className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
    title: "Website & App Development",
    description: "From custom websites to scalable mobile apps, find the developers you need.",
    dataAiHint: "developer code"
  },
  {
    icon: <PenTool className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
    title: "Creative & Design",
    description: "Logo design, branding, illustration, and UI/UX for stunning visual identities.",
    dataAiHint: "graphic design"
  },
  {
    icon: <MessageSquare className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
    title: "Customer Support",
    description: "Build a world-class customer service team to support your users 24/7.",
    dataAiHint: "customer support"
  },
  {
    icon: <BarChart2 className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
    title: "Finance & Accounting",
    description: "Expert financial modeling, bookkeeping, and accounting services.",
    dataAiHint: "finance charts"
  },
  {
    icon: <Briefcase className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
    title: "Consulting",
    description: "Get strategic advice from industry experts in marketing, business, and more.",
    dataAiHint: "business meeting"
  },
  {
    icon: <Settings className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
    title: "Operations",
    description: "Streamline your business processes with administrative and operational support.",
    dataAiHint: "gears machine"
  },
];

export default function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm shadow-md">Our Services</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Explore Our Talent Categories</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our talent community on Upwork encompasses more than 10,000 skills. Here are some of the most popular categories.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 md:grid-cols-3 [perspective:1000px]">
          {services.map((service, index) => (
            <Card key={service.title} className="group relative overflow-hidden transform transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-primary/40 hover:[transform:translateZ(40px)_rotateX(10deg)_rotateY(5deg)]" style={{ transformStyle: 'preserve-3d', transitionDelay: `${index * 50}ms` }}>
               <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               <div className="absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 transform bg-gradient-to-r from-transparent to-white opacity-20 group-hover:left-full group-hover:duration-1000"></div>
              <CardHeader className="relative flex flex-row items-center justify-between pb-2 [transform:translateZ(20px)]">
                <CardTitle className="text-lg font-medium group-hover:text-white transition-colors">{service.title}</CardTitle>
                {service.icon}
              </CardHeader>
              <CardContent className="relative [transform:translateZ(20px)]">
                <p className="text-sm text-muted-foreground group-hover:text-gray-200 transition-colors">{service.description}</p>
                <div className="mt-4 flex items-center text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 group-hover:text-white transition-opacity duration-300">
                  Learn More <ArrowRight className="ml-1 h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
