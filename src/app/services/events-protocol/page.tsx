import React from 'react';
import { Metadata } from 'next';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Events & Protocol | NEDA HOSPITALITY',
  description: 'Seamless event management and VIP protocol services for high-profile occasions.',
};

export default function EventsProtocolPage() {
  return (
    <main className="flex-grow bg-white">
      <div className="bg-slate-900 py-20 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4 tracking-tight">Events & Protocol</h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            We provide talents to deliver unforgettable service in events and VIP protocol management.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Description</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              When the stakes are high, every detail matters. Our Events & Protocol division specializes in planning your events by preparing, serving food and beverages for your guests according to your needs
            </p>
            
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">Examples</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              <li className="flex items-start">
                <span className="mr-2 text-slate-900">•</span>
                <span className="text-slate-600">Birthday</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-slate-900">•</span>
                <span className="text-slate-600">Anniversary</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-slate-900">•</span>
                <span className="text-slate-600">Graduation</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-slate-900">•</span>
                <span className="text-slate-600">Wedding</span>
              </li>
            </ul>

            <div className="bg-slate-50 p-8 rounded-lg border border-slate-100 mt-8">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Planning an Event?</h3>
              <p className="text-slate-600 mb-6">Ensure your event is handled with care.</p>
              <Button href="/contact" variant="primary">Contact Us</Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}