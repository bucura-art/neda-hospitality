import React from 'react';
import { Metadata } from 'next';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Hotel Consultancy | NEDA GROUP LTD',
  description: 'Expert guidance on operations, guest experience, and revenue management for hotels.',
};

export default function HotelConsultancyPage() {
  return (
    <main className="flex-grow bg-white">
      <div className="bg-slate-900 py-20 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4 tracking-tight">Hotel Consultancy</h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            Strategic insights to optimize operations and enhance guest satisfaction.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Operational Excellence</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              In a competitive market, efficiency and distinctiveness are key. Our consultancy division partners with hotel owners and operators to identify opportunities for improvement, streamline processes, and elevate the overall guest experience.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="bg-slate-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Pre-Opening Support</h3>
                <p className="text-slate-600">Guidance on concept development, staffing structures, and standard operating procedures (SOPs) for new properties.</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Guest Experience Audit</h3>
                <p className="text-slate-600">Comprehensive reviews of the guest journey to identify pain points and implement service recovery strategies.</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Revenue Management</h3>
                <p className="text-slate-600">Strategies to maximize occupancy and average daily rate (ADR) through effective pricing and distribution.</p>
              </div>
            </div>

            <div className="text-center mt-12">
              <p className="text-slate-600 mb-6 text-lg">Ready to transform your property&apos;s performance?</p>
              <Button href="/contact" variant="primary">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}