import React from 'react';
import { Shield, Phone, MessageCircle } from 'lucide-react';

const GetStarted = () => {
  const options = [
    {
      icon: Shield,
      title: 'Get started for free',
      description: 'All users get access to Cloudflare\'s free tier, which includes basic security and performance features.',
      buttonText: 'Sign up free',
      buttonStyle: 'btn-primary'
    },
    {
      icon: Phone,
      title: 'Need help choosing?',
      description: 'Our sales team can help you find the right plan for your needs.',
      buttonText: 'Contact sales',
      buttonStyle: 'btn-secondary'
    },
    {
      icon: MessageCircle,
      title: 'Talk to an expert',
      description: 'Get personalized guidance from our technical experts to optimize your setup.',
      buttonText: 'Schedule call',
      buttonStyle: 'btn-outline'
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-cloudflare-orange to-orange-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Get started with the connectivity cloud
          </h2>
          <p className="text-orange-100 text-lg max-w-2xl mx-auto">
            Choose the option that works best for you and start protecting and accelerating your applications today.
          </p>
        </div>

        {/* Options grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {options.map((option, index) => {
            const Icon = option.icon;
            return (
              <div key={index} className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-opacity-20 transition-all duration-200">
                <div className="space-y-6">
                  <div className="flex justify-center">
                    <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white">
                      {option.title}
                    </h3>
                    <p className="text-orange-100 leading-relaxed">
                      {option.description}
                    </p>
                  </div>
                  
                  <button className={`w-full ${
                    option.buttonStyle === 'btn-primary'
                      ? 'bg-white text-cloudflare-orange hover:bg-gray-100'
                      : option.buttonStyle === 'btn-secondary'
                      ? 'bg-cloudflare-orange text-white hover:bg-orange-700'
                      : 'border border-white text-white hover:bg-white hover:text-cloudflare-orange'
                  } font-medium px-6 py-3 rounded-md transition-colors duration-200`}>
                    {option.buttonText}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GetStarted;