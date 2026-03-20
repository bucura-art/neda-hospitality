import React from 'react';
import { Metadata } from 'next';
import { SectionTitle } from '@/components/ui/SectionTitle';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/ServicesCard';
import { team } from '@/data/team';

export const metadata: Metadata = {
  title: 'About Us | NEDA HOSPITALITY',
  description: 'Learn about TEAM NEDA, our mission to elevate hospitality standards, and our commitment to excellence in talent supply and consultancy.',
};

export default function AboutPage() {
  return (
    <main className="flex-grow bg-white">

      {/* About us & Our Team */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle
                title="About us"
                align="left"
                className="mb-6"
              />
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                At NEDA HOSPITALITY, Our mission is to empower hospitality businesses and professionals to achieve their highest potential. We strive to be the catalyst for excellence by providing top-tier talent, strategic consultancy, and transformative training solutions.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                We believe that true hospitality goes beyond service; it is about creating memorable experiences. Our goal is to ensure that every partner we work with is equipped to deliver those experiences consistently.
              </p>
            </div>
            <div className="bg-slate-100 rounded-lg p-8 h-full flex flex-col justify-center border border-slate-200">
               <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Team</h3>
               <p className="text-slate-600 text-lg italic">
                 Team NEDA, is consist of individuals who are recognized for integrity, expertise, and unwavering commitment to quality.
               </p>
               <div className="flex justify-center mt-8 space-x-4">
                 {team.map((member) => (
                   <div key={member.id} className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-yellow-500">
                     <Image
                       src={member.image}
                       alt={member.alt}
                       fill
                       className="object-cover"
                     />
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Our Values" subtitle="The principles that guide every interaction and decision." />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <Card className="p-8">
              <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Excellence</h3>
              <p className="text-slate-600">We set high standards for ourselves and our partners, refusing to compromise on quality in recruitment, training, or consultancy.</p>
            </Card>
            <Card className="p-8">
              <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Partnership</h3>
              <p className="text-slate-600">We view our clients not just as customers, but as long-term partners. Your success is our success.</p>
            </Card>
            <Card className="p-8">
              <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Innovation</h3>
              <p className="text-slate-600">The hospitality landscape is evolving. We stay ahead of trends to provide modern, relevant solutions.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Work With Us</h2>
          <p className="text-slate-600 max-w-2xl mx-auto mb-8 text-lg">
            Whether you are an employer seeking talent or a professional looking for your next opportunity, TEAM NEDA is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/employers" variant="primary">For Employers</Button>
            <Button href="/talents" variant="outline">For Talents</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
