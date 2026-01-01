
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';
import ServiceCard from '../components/ServiceCard';

const Home: React.FC = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative bg-white pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
            <div className="mb-12 lg:mb-0">
              <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-bold tracking-wide uppercase mb-6">
                Reliable Software Partners
              </span>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1] mb-8">
                Smart Software Solutions for <span className="text-blue-600">Growing</span> Businesses.
              </h1>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-xl">
                We bridge the gap between complex technology and business goals. 
                Delivering high-quality, custom software that helps your business scale without the enterprise price tag.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl text-center hover:bg-blue-700 transition-all shadow-xl shadow-blue-200"
                >
                  Contact Us
                </Link>
                <Link
                  to="/services"
                  className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 font-bold rounded-xl text-center hover:bg-gray-50 transition-all"
                >
                  Explore Services
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-gray-200 rounded-full blur-3xl opacity-50"></div>
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200&h=800"
                alt="Our small skilled software team in a modern office environment"
                className="rounded-3xl shadow-2xl border border-white relative z-10 object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Stats Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900 rounded-3xl p-12 lg:p-16 text-white grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div>
            <div className="text-4xl font-bold mb-2">50+</div>
            <div className="text-gray-400">Projects Delivered</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">98%</div>
            <div className="text-gray-400">Client Retention</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">12+</div>
            <div className="text-gray-400">Industry Sectors</div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Core Expertise</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We focus on what matters: stability, performance, and user experience.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.slice(0, 3).map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/services" className="text-blue-600 font-bold hover:underline inline-flex items-center text-lg">
            View All Services
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Simple CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-50 border border-blue-100 rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to bring your software idea to life?</h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Schedule a free consultation with our team. We'll discuss your requirements and provide an honest, no-obligation estimate.
          </p>
          <Link
            to="/contact"
            className="inline-block px-10 py-5 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
