import React from 'react';
import { Metadata } from 'next';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Staff Training | NEDA GROUP LTD',
  description: 'Comprehensive training programs to elevate service standards and staff performance.',
};

export default function StaffTrainingPage() {
  return (
    <main className="flex-grow bg-white">
      <div className="bg-slate-900 py-20 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4 tracking-tight">Staff Training</h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            Empowering your team with the skills to deliver unforgettable service.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Investing in People</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Great service doesn&apos;t happen by accident; it is the result of consistent training and a culture of excellence. TEAM NEDA provides bespoke training modules tailored to the specific needs of your establishment, ensuring your team performs with confidence and consistency.
            </p>
            
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">Training Modules</h3>
            <div className="space-y-6 mb-10">
              <div className="border-l-4 border-slate-900 pl-4">
                <h4 className="text-lg font-bold text-slate-900">Luxury Service Etiquette</h4>
                <p className="text-slate-600">Mastering the art of anticipation, discretion, and personalized attention for high-end clientele.</p>
              </div>
              <div className="border-l-4 border-slate-900 pl-4">
                <h4 className="text-lg font-bold text-slate-900">Leadership & Management</h4>
                <p className="text-slate-600">Developing the next generation of hospitality leaders with skills in team motivation and conflict resolution.</p>
              </div>
              <div className="border-l-4 border-slate-900 pl-4">
                <h4 className="text-lg font-bold text-slate-900">Technical Skills Workshops</h4>
                <p className="text-slate-600">Hands-on training for food and beverage service, housekeeping standards, and front-office operations.</p>
              </div>
            </div>

            <div className="text-center mt-12">
              <Button href="/contact" variant="primary">Contact Us</Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}