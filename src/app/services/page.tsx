import React from 'react';
import { Metadata } from 'next';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/ServicesCard';
import { Button } from '@/components/ui/Button';
import { services } from '@/data/services';

export const metadata: Metadata = {
  title: 'Our Services | NEDA HOSPITALITY',
  description: 'Explore our comprehensive hospitality solutions including talent supply, consultancy, training, and event management.',
};

export default function ServicesPage() {
  return (
    <main className="flex-grow bg-slate-50">

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <Card key={service.title} className="flex flex-col p-8 h-full !bg-teal-50 !border-teal-100">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h2>
                <p className="text-slate-600 mb-8 text-lg flex-grow leading-relaxed">{service.description}</p>
                <div className="mt-auto">
                  <Button href={`/services/${service.slug}`} variant="outline">
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-20 border-t border-slate-100">
        <div className="container mx-auto px-4 text-center">
           <SectionTitle title="Need a Custom Solution?" subtitle="We understand that every business is unique. Contact us to discuss your specific requirements." />
           <Button href="/contact" variant="primary">Contact Us</Button>
        </div>
      </section>
    </main>
  );
}