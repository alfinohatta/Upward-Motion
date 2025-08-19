import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Careers() {
  return (
    <section id="careers" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">Join Our Mission</h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Are you driven by innovation and passionate about shaping the future of work? At Upward Motion, we’re building a diverse team of thinkers, creators, and problem-solvers who are dedicated to empowering global talent. If you’re ready to make an impact and grow with a forward-thinking company, we want to hear from you.
          </p>
        </div>
        <div className="mx-auto w-full max-w-sm space-y-2">
          <Button type="submit" size="lg" className="w-full">
            View Open Positions
          </Button>
        </div>
      </div>
    </section>
  );
}
