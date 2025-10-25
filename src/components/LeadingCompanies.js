import React from 'react';
import { Shield } from 'lucide-react';

const LeadingCompanies = () => {
  const companies = [
    { name: 'Broadcom', logo: '/images/broadcom-logo.png' },
    { name: 'Shopify', logo: '/images/shopify-logo.png' },
    { name: 'DoorDash', logo: '/images/doordash-logo.png' },
    { name: 'Garmin', logo: '/images/garmin-logo.png' },
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Leading companies rely on{' '}
            <span className="text-gradient">Cloudflare</span>
          </h2>
        </div>

        {/* Company logos */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {companies.map((company, index) => (
            <div key={index} className="flex items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              <div className="text-gray-400 font-bold text-lg">{company.name}</div>
            </div>
          ))}
        </div>

        {/* Feature highlight */}
        <div className="bg-gradient-to-r from-cloudflare-orange to-orange-600 rounded-2xl p-8 lg:p-12 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <Shield className="h-8 w-8" />
                <span className="text-sm font-medium uppercase tracking-wide">Security</span>
              </div>
              
              <h3 className="text-2xl lg:text-3xl font-bold">
                Connect users and apps securely
              </h3>
              
              <p className="text-orange-100 text-lg leading-relaxed">
                Keep your people safe and productive as any device, from anywhere with unified SASE and Zero Trust solutions.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-cloudflare-orange hover:bg-gray-100 font-medium px-6 py-3 rounded-md transition-colors duration-200">
                  Start for free
                </button>
                <button className="border border-white text-white hover:bg-white hover:text-cloudflare-orange font-medium px-6 py-3 rounded-md transition-colors duration-200">
                  Learn more
                </button>
              </div>
            </div>
            
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-64 h-48 bg-white bg-opacity-20 rounded-xl backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-white bg-opacity-30 rounded-full mx-auto flex items-center justify-center">
                      <Shield className="h-8 w-8 text-white" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 bg-white bg-opacity-40 rounded w-32 mx-auto"></div>
                      <div className="h-2 bg-white bg-opacity-30 rounded w-24 mx-auto"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-16 bg-gray-50 rounded-2xl p-8 lg:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="text-xl lg:text-2xl text-gray-900 font-medium mb-6">
              "Discord is where the world builds relationships. Cloudflare helps us deliver on that mission, connecting our internal teams and external communities at scale. They help us stay focused on what we do best: helping every person in the world find belonging every request to our critical apps is processed in the blink of an eye."
            </blockquote>
            <div className="space-y-2">
              <div className="font-semibold text-gray-900">Jane Smith</div>
              <div className="text-gray-600">Senior VP of Infrastructure, Discord</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadingCompanies;