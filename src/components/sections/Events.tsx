import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock } from "lucide-react";

const events = [
  {
    title: "The Future of Remote Work",
    date: "October 28, 2024",
    time: "1:00 PM EST",
    description: "Join industry leaders to discuss the trends and technologies shaping the future of remote collaboration and talent management.",
  },
  {
    title: "Mastering Your Freelance Career",
    date: "November 12, 2024",
    time: "3:00 PM PST",
    description: "A workshop for independent professionals on how to build a successful brand, win high-value clients, and manage your finances.",
  },
  {
    title: "AI in the Modern Workforce",
    date: "December 5, 2024",
    time: "10:00 AM GMT",
    description: "Explore how artificial intelligence is creating new opportunities for businesses and talent on a global scale.",
  },
  {
    title: "Web3 & The Creator Economy",
    date: "January 15, 2025",
    time: "11:00 AM EST",
    description: "Discover how decentralized technologies are empowering creators and reshaping the ownership of digital content.",
  },
  {
    title: "Cybersecurity for Small Businesses",
    date: "February 2, 2025",
    time: "2:00 PM CST",
    description: "Learn essential strategies to protect your business from online threats and secure your digital assets.",
  },
  {
    title: "The Art of the Pitch",
    date: "March 10, 2025",
    time: "4:00 PM PST",
    description: "Perfect your pitching skills to win over investors, clients, and partners with a compelling narrative.",
  },
];

export default function Events() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm shadow-md">Events</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Upcoming Webinars & Workshops</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Stay ahead of the curve with our expert-led events.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Card key={event.title} className="relative flex flex-col transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20">
               <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary/30 rounded-lg opacity-0 hover:opacity-100 transition-opacity"></div>
              <CardHeader className="relative">
                <CardTitle>{event.title}</CardTitle>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground pt-2">
                  <div className="flex items-center">
                    <Calendar className="mr-1 h-4 w-4" />
                    {event.date}
                  </div>
                  <div className="flex items-center">
                    <Clock className="mr-1 h-4 w-4" />
                    {event.time}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="relative flex-1">
                <CardDescription>{event.description}</CardDescription>
              </CardContent>
              <CardFooter className="relative">
                <Button variant="outline" className="w-full bg-background/50 backdrop-blur-sm">Register Now</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
