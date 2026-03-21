// Placeholder privacy policy

import React from 'react';
import { Metadata } from 'next';
import { SectionTitle } from '@/components/ui/SectionTitle';


export const metadata: Metadata = {
  title: 'Privacy Policy | NEDA HOSPITALITY',
  description: 'Learn about TEAM NEDA, our Privacy Policy.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="flex-grow bg-white">

      {/* Place holder for privacy policy */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle
                title="Privacy Policy"
                align="left"
                className="mb-6"
              />
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Under development...
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Our team is still working on privacy policy regarding the use NEDA HOSPITALITY SOLUTIONS.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}