import React from 'react';
import { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/ServicesCard';

export const metadata: Metadata = {
  title: 'For Employers | NEDA HOSPITALITY',
  description: 'Partner with TEAM NEDA to find exceptional hospitality talent and consultancy solutions for your business.',
};

export default function EmployersPage() {
  return (
    <main className="flex-grow bg-white">

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Why Partner With Us?" subtitle="We deliver more than just staff; we deliver peace of mind." />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Fair Recruitement</h3>
              <p className="text-slate-600">Every candidate undergoes a multi-stage screening process, ensuring technical proficiency and cultural fit.</p>
            </Card>
            <Card>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Rapid Deployment</h3>
              <p className="text-slate-600">Our extensive database allows us to fill critical vacancies quickly without compromising on quality.</p>
            </Card>
            <Card>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Long-term Success</h3>
              <p className="text-slate-600">We focus on retention. Our candidates are career-focused professionals looking for stability and growth.</p>
            </Card>
          </div>

          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">Our Recruitment Process</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold">1</div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Consultation</h3>
                  <p className="text-slate-600">We discuss your specific needs, brand culture, and operational requirements.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold">2</div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Sourcing & Screening</h3>
                  <p className="text-slate-600">We identify potential candidates and conduct in-depth interviews and skill checks.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold">3</div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Selection & Placement</h3>
                  <p className="text-slate-600">You interview the shortlisted candidates, and we handle the onboarding logistics.</p>
                </div>
              </div>
            </div>

            <div className="mt-16 text-center bg-slate-50 p-10 rounded-xl border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Ready to Hire?</h3>
              <p className="text-slate-600 mb-8">Tell us about your staffing needs and we will get to work immediately.</p>
              <Button href="/contact" variant="primary">Submit a Request</Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
