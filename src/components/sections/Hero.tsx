import React from 'react';
import { Button } from '@/components/ui/Button';


export const Hero = () => {
  return (
    <section className="relative bg-[#211548] bg-gradient-to-b from-[#3061c2] via-[#3061c2] to-[#9cae77] py-20 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <p className="mt-4 text-lg font-extrabold text-white mb-6">
          <span className="border-b-2 border-yellow-400 pb-1">
            NEDA HOSPITALITY SOLUTIONS
          </span>
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
          Elevating Hospitality <br className="hidden sm:block" />
          <span className="text-slate-300">to Excellence</span>
        </h1>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/employers" variant="secondary">
            Partner with us
          </Button>
          <Button href="/services" variant="secondary">
            Explore services
          </Button>
          <Button href="/contact" variant="secondary">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
};