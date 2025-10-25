import React from 'react';
import { Users, Shield, Zap, Globe } from 'lucide-react';

const ConnectivityCloud = () => {
  const features = [
    {
      icon: Users,
      title: 'Connect your people, apps and AI agents',
      description: 'Modernize your network and secure your workforce against unauthorized access, with browsing controls and phishing. Accelerate your journey to Zero Trust with our SASE platform today.',
      buttonText: 'Contact sales',
      buttonSecondary: 'Learn more',
      related: [
        'Cloudflare Zero Trust (SASE)',
        '30-day SASE journey'
      ]
    },
    {
      icon: Shield,
      title: 'Protect and accelerate websites and AI-enabled apps',
      description: 'Use our industry-leading WAF, DDoS, and bot protection to protect your websites, APIs, and AI accelerators while accelerating performance with our ultra-fast global network.',
      buttonText: 'Start for free',
      buttonSecondary: 'Compare plans',
      related: [
        'Cloudflare named a Leader in Forrester Wave for WAF for 2024'
      ]
    },
    {
      icon: Zap,
      title: 'Build and secure AI agents',
      description: 'Agents are the future of AI, and Cloudflare is the best place to get started. Use our Agent Framework and orchestration tools to run the models you choose and deploy them globally. Protect your AI workloads and remove the barriers of your apps.',
      buttonText: 'Start building today',
      buttonSecondary: 'Developer docs',
      related: [
        'Build AI apps quickly',
        'Build AI Agents'
      ]
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Our connectivity cloud is the best place to
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Over 30 cloud services on one unified platform, uniquely powered by a global cloud network. We call it the connectivity cloud.
          </p>
        </div>

        {/* Features */}
        <div className="space-y-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isReversed = index % 2 === 1;
            
            return (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                isReversed ? 'lg:grid-flow-col-dense' : ''
              }`}>
                {/* Content */}
                <div className={`space-y-6 ${
                  isReversed ? 'lg:col-start-2' : ''
                }`}>
                  <div className="space-y-4">
                    <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="btn-primary">
                      {feature.buttonText}
                    </button>
                    <button className="btn-outline">
                      {feature.buttonSecondary}
                    </button>
                  </div>
                  
                  {feature.related && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-gray-900">Related</p>
                      <div className="space-y-1">
                        {feature.related.map((item, idx) => (
                          <a key={idx} href="#" className="block text-sm text-cloudflare-blue hover:underline">
                            {item}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Visual */}
                <div className={`flex justify-center ${
                  isReversed ? 'lg:col-start-1' : ''
                }`}>
                  {index === 0 && (
                    <div className="relative w-80 h-80">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl">
                        <div className="absolute inset-4 flex items-center justify-center">
                          <div className="grid grid-cols-3 gap-4">
                            <div className="w-12 h-12 bg-cloudflare-orange rounded-full opacity-80"></div>
                            <div className="w-8 h-8 bg-blue-500 rounded-lg opacity-70"></div>
                            <div className="w-10 h-10 bg-green-500 rounded-full opacity-75"></div>
                            <div className="w-6 h-6 bg-purple-500 rounded-full opacity-80"></div>
                            <div className="w-14 h-14 bg-cloudflare-orange rounded-2xl opacity-90"></div>
                            <div className="w-8 h-8 bg-red-500 rounded-lg opacity-70"></div>
                            <div className="w-10 h-10 bg-yellow-500 rounded-full opacity-75"></div>
                            <div className="w-6 h-6 bg-indigo-500 rounded-full opacity-80"></div>
                            <div className="w-12 h-12 bg-pink-500 rounded-full opacity-70"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {index === 1 && (
                    <div className="relative w-80 h-80">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl flex items-center justify-center">
                        <div className="w-32 h-20 bg-white rounded-lg shadow-lg flex items-center justify-center">
                          <div className="w-16 h-2 bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {index === 2 && (
                    <div className="relative w-80 h-80">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-indigo-900 rounded-2xl flex items-center justify-center">
                        <div className="w-64 h-48 bg-gray-900 rounded-lg p-4">
                          <div className="space-y-2">
                            <div className="h-2 bg-blue-400 rounded w-3/4"></div>
                            <div className="h-2 bg-green-400 rounded w-1/2"></div>
                            <div className="h-2 bg-yellow-400 rounded w-2/3"></div>
                            <div className="h-2 bg-purple-400 rounded w-1/3"></div>
                          </div>
                          <div className="mt-4 w-8 h-8 bg-cloudflare-orange rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ConnectivityCloud;