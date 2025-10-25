import React from 'react';
import { Zap, Shield, Globe, Upload, TrendingUp, Package } from 'lucide-react';

const HowCloudflareHelps = () => {
  const helpItems = [
    {
      icon: Zap,
      title: 'Accelerate website performance',
      description: 'Speed up your website and applications with our global CDN'
    },
    {
      icon: Shield,
      title: 'Block bad traffic',
      description: 'Protect against DDoS attacks, bots, and other threats'
    },
    {
      icon: Globe,
      title: 'Optimize video experiences',
      description: 'Deliver high-quality video content at scale'
    },
    {
      icon: Upload,
      title: 'Deploy serverless code',
      description: 'Run code at the edge for better performance'
    },
    {
      icon: TrendingUp,
      title: 'Deploy AI on the edge',
      description: 'Bring AI capabilities closer to your users'
    },
    {
      icon: Package,
      title: 'Eliminate egress fees for object storage',
      description: 'Store and serve content without bandwidth charges'
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-cloudflare-orange to-orange-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            How Cloudflare can help
          </h2>
        </div>

        {/* Help items grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {helpItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 hover:bg-opacity-20 transition-all duration-200">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    <p className="text-orange-100 text-sm">{item.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="bg-white text-cloudflare-orange hover:bg-gray-100 font-medium px-8 py-3 rounded-md transition-colors duration-200">
            Show more
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowCloudflareHelps;