import React from 'react';
import { Button } from '@/components/ui/Button';

export const CTA = () => {
  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight mb-4">Ready to Elevate Your Service?</h2>
        <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-10">
          Connect with TEAM NEDA today to discuss how we can support your hospitality goals.
        </p>
        <Button href="/contact" variant="secondary">
          Contact us
        </Button>
      </div>
    </section>
  );
};