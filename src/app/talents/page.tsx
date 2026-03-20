import React from 'react';
import { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/ServicesCard';

export const metadata: Metadata = {
  title: 'For Talents | NEDA GROUP LTD',
  description: 'Join the NEDA GROUP network and advance your career in the luxury hospitality sector.',
};

export default function TalentsPage() {
  return (
    <main className="flex-grow bg-white">

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Elevate Your Career" subtitle="We connect ambitious professionals with the world's leading hotels and resorts." />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-4xl mx-auto">
            <Card className="p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-3">Access to Top Brands</h3>
              <p className="text-slate-600">Gain exclusive access to job openings at prestigious 5-star hotels, luxury resorts, and fine dining establishments that often don &apos;t advertise publicly.</p>
            </Card>
            <Card className="p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-3">Career Development</h3>
              <p className="text-slate-600">Benefit from our training programs and career guidance to refine your skills and increase your market value.</p>
            </Card>
          </div>

          <div className="bg-slate-50 py-16 rounded-2xl">
            <div className="max-w-3xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">What We Look For</h2>
              <div className="space-y-6 text-lg text-slate-600">
                <p>
                  We are constantly seeking dedicated professionals who are passionate about service. While technical skills are important, we prioritize attitude, reliability, and a genuine desire to exceed guest expectations.
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Proven experience in hospitality (Hotels, F&B, Events)</li>
                  <li>Impeccable grooming and presentation</li>
                  <li>Strong communication skills</li>
                  <li>Commitment to excellence and teamwork</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Join Our Network</h3>
            <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
              Ready to take the next step?
            </p>
            <Button href="/contact" variant="primary">Contact us</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
