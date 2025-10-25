import React from 'react';

const GlobalNetwork = () => {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            One global cloud network{' '}
            <span className="text-gradient">unlike any other</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Only Cloudflare offers an intelligent, programmable cloud network built from the ground up for security, speed, and reliability.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-cloudflare-orange mb-2">320+</div>
            <div className="text-sm text-gray-600">Cities</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-cloudflare-orange mb-2">120+</div>
            <div className="text-sm text-gray-600">Countries</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-cloudflare-orange mb-2">100%</div>
            <div className="text-sm text-gray-600">Uptime SLA</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-cloudflare-orange mb-2">55M+</div>
            <div className="text-sm text-gray-600">Domains</div>
          </div>
        </div>

        {/* World Map Visualization */}
        <div className="relative bg-white rounded-2xl p-8 shadow-lg">
          <div className="flex justify-center items-center h-96">
            <div className="relative w-full max-w-4xl">
              {/* Simplified world map representation */}
              <div className="relative w-full h-64 bg-gradient-to-b from-blue-50 to-blue-100 rounded-xl overflow-hidden">
                {/* Continents represented as abstract shapes */}
                <div className="absolute top-12 left-16 w-32 h-20 bg-cloudflare-orange opacity-80 rounded-full transform rotate-12"></div>
                <div className="absolute top-8 left-48 w-40 h-24 bg-cloudflare-orange opacity-70 rounded-full transform -rotate-6"></div>
                <div className="absolute top-16 right-32 w-28 h-16 bg-cloudflare-orange opacity-75 rounded-full transform rotate-45"></div>
                <div className="absolute bottom-16 left-24 w-24 h-20 bg-cloudflare-orange opacity-85 rounded-full transform -rotate-12"></div>
                <div className="absolute bottom-12 right-48 w-36 h-18 bg-cloudflare-orange opacity-70 rounded-full transform rotate-6"></div>
                
                {/* Network connection lines */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200">
                  <defs>
                    <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f48120" stopOpacity="0.3" />
                      <stop offset="50%" stopColor="#f48120" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#f48120" stopOpacity="0.3" />
                    </linearGradient>
                  </defs>
                  <path d="M50,80 Q200,40 350,100" stroke="url(#connectionGradient)" strokeWidth="2" fill="none" />
                  <path d="M80,120 Q200,80 320,140" stroke="url(#connectionGradient)" strokeWidth="2" fill="none" />
                  <path d="M100,60 Q250,100 380,80" stroke="url(#connectionGradient)" strokeWidth="2" fill="none" />
                </svg>
              </div>
              
              {/* Stats overlay */}
              <div className="absolute -top-4 left-8 bg-white rounded-lg shadow-md p-3 border border-gray-200">
                <div className="text-2xl font-bold text-cloudflare-orange">72+</div>
                <div className="text-xs text-gray-600">Cloud services available globally</div>
              </div>
              
              <div className="absolute -bottom-4 right-8 bg-white rounded-lg shadow-md p-3 border border-gray-200">
                <div className="text-2xl font-bold text-cloudflare-orange">100%</div>
                <div className="text-xs text-gray-600">Other threats blocked each day</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalNetwork;