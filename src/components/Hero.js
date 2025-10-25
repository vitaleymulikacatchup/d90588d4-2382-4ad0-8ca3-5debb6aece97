import React from 'react';

const Hero = () => {
  return (
    <section className="relative bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Connect, protect, and build{' '}
                <span className="text-gradient">everywhere</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-lg">
                Make employees, applications and networks faster and more secure everywhere, while reducing complexity and cost.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary">
                Contact sales
              </button>
              <button className="btn-outline">
                Get started for free
              </button>
            </div>
          </div>

          {/* Right content - Orange circle */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="w-80 h-80 lg:w-96 lg:h-96 bg-cloudflare-orange rounded-full animate-float opacity-90"></div>
          </div>
        </div>
      </div>

      {/* Bottom stats section */}
      <div className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <div className="w-6 h-6 bg-cloudflare-orange rounded"></div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Introducing Cloudflare AI Security Suite</h3>
                <p className="text-sm text-gray-600">Protect against AI-powered threats with our comprehensive security solutions.</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <div className="w-6 h-6 bg-yellow-500 rounded"></div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">2023 Cloudflare Security Report</h3>
                <p className="text-sm text-gray-600">Insights into the latest security threats and trends from our global network.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;