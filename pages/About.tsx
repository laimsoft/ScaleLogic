
import React from 'react';
import { COMPANY_NAME } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pb-24">
      {/* Intro */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-8 leading-tight">
                About <span className="text-blue-600">{COMPANY_NAME}</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Founded with a simple mission: to make high-quality custom software accessible to businesses of all sizes. 
                We believe that great software shouldn't just be for tech giants.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Our team is small, highly skilled, and obsessively focused on client success. 
                When you work with us, you're not just a ticket number; you're a partner. 
                We take the time to understand your business as if it were our own.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-3xl font-bold text-gray-900">5+</h4>
                  <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Years Experience</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-gray-900">100%</h4>
                  <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Commitment</p>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000&h=800"
                alt="Our collaborative team culture"
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Our Core Principles</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center p-8">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Trust Above All</h3>
            <p className="text-gray-600">We prioritize transparency in everything from timelines to technical limitations.</p>
          </div>
          <div className="text-center p-8">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Agile Quality</h3>
            <p className="text-gray-600">We deliver iteratively, ensuring quality is baked into every deployment cycle.</p>
          </div>
          <div className="text-center p-8">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Partner Growth</h3>
            <p className="text-gray-600">Success is measured by how much our software moves the needle for your business.</p>
          </div>
        </div>
      </section>

      {/* Small Team Highlight */}
      <section className="bg-gray-900 mt-24 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Meet the Leads</h2>
            <p className="text-gray-400">The experienced hands behind your projects.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="text-center">
              <img
                src="https://picsum.photos/id/1011/400/400"
                alt="Founder"
                className="w-48 h-48 rounded-full mx-auto mb-6 border-4 border-blue-600 p-1"
              />
              <h4 className="text-2xl font-bold mb-1">Alex Sterling</h4>
              <p className="text-blue-400 font-medium mb-4">Founder & Lead Architect</p>
              <p className="text-gray-400 text-sm italic">"I started ScaleLogic because I saw too many small businesses getting over-charged for under-performing software."</p>
            </div>
            <div className="text-center">
              <img
                src="https://picsum.photos/id/1027/400/400"
                alt="Product Lead"
                className="w-48 h-48 rounded-full mx-auto mb-6 border-4 border-gray-700 p-1"
              />
              <h4 className="text-2xl font-bold mb-1">Sarah Chen</h4>
              <p className="text-blue-400 font-medium mb-4">Head of Product Strategy</p>
              <p className="text-gray-400 text-sm italic">"My job is to ensure that what we build actually solves the problems your users face every day."</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
