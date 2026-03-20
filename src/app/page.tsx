import { Hero } from '@/components/sections/Hero';
import { ServicesOverview } from '@/components/sections/ServicesOverview';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { CTA } from '@/components/sections/CTA';
import { FeaturedTestimonials } from '@/components/sections/FeaturedTestimonials';

export default function Home() {
  return (
    <main className="flex-grow flex flex-col">
      <Hero />
      <ServicesOverview />
      <FeaturedTestimonials />
      <WhyChooseUs />
      <CTA />
    </main>
  );
}