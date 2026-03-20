import React from 'react';
import { SectionTitle } from '@/components/ui/SectionTitle';

const features = [
  {
    title: "Industry Expertise",
    description: "Decades of combined experience in luxury hospitality management and operations."
  },
  {
    title: "Tailored Solutions",
    description: "Customized strategies that align with your brand's unique identity and goals."
  },
  {
    title: "Quality Assurance",
    description: "Talents screening and training processes to ensure the highest standards of service."
  }
];

export const WhyChooseUs = () => {
  return (
    <section className="py-5 bg-teal-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="WHY NEDA HOSPITALITY SOLUTIONS?"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="w-12 h-12 bg-teal-700 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};