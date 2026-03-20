import React from 'react';
import { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { SectionTitle } from '@/components/ui/SectionTitle';

export const metadata: Metadata = {
  title: 'Talent Supply | NEDA HOSPITALITY',
  description: 'Providing top-tier hospitality professionals for hotels, resorts, and restaurants.',
};

export default function TalentSupplyPage() {
  return (
    <main className="flex-grow bg-white">
      <div className="bg-slate-900 py-20 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4 tracking-tight">Talent Supply</h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            We provide talents to Hotel, coffee shops, Bar, Resort, Guest House, and Restaurant.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">Avalaible Talents</h3>
            <ul className="list-disc list-inside space-y-2 text-slate-600 mb-10 ml-2">
              <li>Managers</li>
              <li>Chefs</li>
              <li>Service</li>
              <li>Bartenders</li>
              <li>Housekeeping</li>
              <li>Front office Management</li>
              <li>Concierge</li>
              <li>Event Coordinators</li>
            </ul>

            <h3 className="text-2xl font-semibold text-slate-900 mb-4">The Process</h3>
            <p className="text-slate-600 mb-8 leading-relaxed">
              We utilize a rigorous screening process that includes background checks, skill assessments, and behavioral interviews to ensure a perfect fit for your organizational culture. Whether you need temporary staffing for peak seasons or permanent executive placements, we deliver reliability and quality.
            </p>

            <div className="bg-slate-50 p-8 rounded-lg border border-slate-100 text-center mt-12">
              <h3 className="text-xl font-bold text-slate-900 mb-3">Looking for Talent?</h3>
              <p className="text-slate-600 mb-6">Let us help you build your dream team.</p>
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