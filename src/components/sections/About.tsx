'use client';

import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm shadow-md">About Us</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Pioneering the Future of Work</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              At Upward Motion, we see a world where talent knows no boundaries. We are dedicated to creating a dynamic, trust-driven marketplace that empowers skilled professionals and innovative companies to connect and collaborate seamlessly. Our mission is to forge a new work paradigm—one that is more flexible, inclusive, and rewarding for everyone.
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We serve everyone from solo entrepreneurs to Fortune 100 enterprises, providing the tools and trust needed to build incredible things together. By fostering a global community, we unlock economic opportunities, helping people build better lives and businesses achieve greater heights. Join us in shaping a world of endless potential.
            </p>
          </div>
          <div className="relative group [perspective:1000px]">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg blur-xl opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
            <div className="relative mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full shadow-2xl transition-transform duration-500 group-hover:[transform:rotateX(15deg)_rotateY(-10deg)_scale(1.1)] [transform-style:preserve-3d]">
              <Image
                src="https://placehold.co/600x400.png"
                alt="About Upward Motion"
                width={600}
                height={400}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                data-ai-hint="team collaboration office"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>
              <div className="absolute inset-0 ring-1 ring-inset ring-black/20 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
       <style jsx>{`
        @keyframes tilt {
          0%, 50%, 100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(0.2deg);
          }
          75% {
            transform: rotate(-0.2deg);
          }
        }
        .animate-tilt {
          animation: tilt 15s infinite linear;
        }
      `}</style>
    </section>
  );
}
