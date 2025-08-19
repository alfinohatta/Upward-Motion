'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const { clientX, clientY, currentTarget } = event;
      if (currentTarget) {
        const { left, top, width, height } = (currentTarget as HTMLElement).getBoundingClientRect();
        const x = (clientX - left - width / 2) / (width / 2);
        const y = (clientY - top - height / 2) / (height / 2);
        setMousePosition({ x, y });
      }
    };

    const heroSection = document.getElementById('home');
    if (heroSection) {
      heroSection.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (heroSection) {
        heroSection.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  const imageStyle = {
    transform: `rotateY(${mousePosition.x * 10}deg) rotateX(${-mousePosition.y * 10}deg) translateZ(50px)`,
    transition: 'transform 0.1s linear',
  };

  return (
    <section id="home" className="relative w-full overflow-hidden py-12 md:py-24 lg:py-32 xl:py-48">
       <div className="absolute inset-0 bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-primary/20 rounded-full blur-3xl animate-blob-1"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] bg-purple-500/20 rounded-full blur-3xl animate-blob-2"></div>

      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                Unlock Your Potential with Global Talent
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Upward Motion is the world’s work marketplace that connects businesses with independent talent from across the globe. Find the perfect match for your project.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow">Find Talent</Button>
              <Button size="lg" variant="outline" className="shadow-lg shadow-black/20">Find Work</Button>
            </div>
          </div>
          <div className="relative flex items-center justify-center [perspective:1500px]">
            <div className="relative w-full max-w-[400px] h-[400px] lg:max-w-full lg:h-[500px] group [transform-style:preserve-3d]">
                <Image
                    src="https://placehold.co/600x600.png"
                    alt="3D Character"
                    width={600}
                    height={600}
                    className="relative z-10 object-contain animate-float [filter:drop-shadow(0_25px_25px_rgba(138,43,226,0.3))_drop-shadow(0_10px_10px_rgba(0,0,0,0.2))] group-hover:animate-float-hover"
                    data-ai-hint="3d character professional"
                    style={imageStyle}
                />
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0px) rotateX(0deg) rotateY(0deg) translateZ(0);
          }
          50% {
            transform: translateY(-25px) rotateX(5deg) rotateY(-5deg) translateZ(20px);
          }
          100% {
            transform: translateY(0px) rotateX(0deg) rotateY(0deg) translateZ(0);
          }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }

        @keyframes float-hover {
          0% {
            transform: translateY(0px) rotateX(0deg) rotateY(0deg) translateZ(0);
          }
          50% {
            transform: translateY(-35px) rotateX(8deg) rotateY(-8deg) translateZ(30px);
          }
          100% {
            transform: translateY(0px) rotateX(0deg) rotateY(0deg) translateZ(0);
          }
        }
        .group-hover\\:animate-float-hover {
            animation: float-hover 6s ease-in-out infinite;
        }

        @keyframes blob-1 {
          0%, 100% { transform: translate(-55%, -55%) scale(1); }
          50% { transform: translate(-45%, -45%) scale(1.1); }
        }
        .animate-blob-1 {
          animation: blob-1 10s ease-in-out infinite;
        }
        @keyframes blob-2 {
          0%, 100% { transform: translate(-45%, -45%) scale(1); }
          50% { transform: translate(-55%, -55%) scale(1.1); }
        }
        .animate-blob-2 {
           animation: blob-2 12s ease-in-out infinite reverse;
           animation-delay: 2s;
        }
      `}</style>
    </section>
  );
}
