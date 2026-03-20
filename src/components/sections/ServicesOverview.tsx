import React from 'react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/ServicesCard';
import { Button } from '@/components/ui/Button';
import { services } from '@/data/services';

export const ServicesOverview = () => {
  return (
    <section className="pt-5 pb-5 bg-cyan-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Our Services"
          subtitle="Comprehensive solutions tailored for  hospitality indusrty."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col h-full !bg-teal-100 !border-teal-100">
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-6 flex-grow">{service.description}</p>
              <Button href={`/services/${service.slug}`} variant="outline" className="mt-auto bg-white text-blue-600 border-blue-600 hover:bg-blue-50 hover:text-blue-700">
                View Details
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};