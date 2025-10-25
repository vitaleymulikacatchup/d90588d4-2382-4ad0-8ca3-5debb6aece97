import React from 'react';
import { Phone } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'GETTING STARTED',
      links: [
        'Free plans',
        'Small business plans',
        'For enterprises',
        'Get a recommendation',
        'Request a demo'
      ]
    },
    {
      title: 'SOLUTIONS',
      links: [
        'Connectivity cloud',
        'Application services',
        'SASE and workspace security',
        'Network services',
        'Developer platform'
      ]
    },
    {
      title: 'SUPPORT',
      links: [
        'Help center',
        'Customer support',
        'Community forum',
        'Developers Discord',
        'Lost account access?'
      ]
    },
    {
      title: 'COMPLIANCE',
      links: [
        'Compliance resources',
        'Trust',
        'GDPR',
        'Responsible AI',
        'Transparency report'
      ]
    },
    {
      title: 'COMPANY',
      links: [
        'About Cloudflare',
        'Network map',
        'Our team',
        'Logos & press kit',
        'Diversity, equity, & inclusion'
      ]
    }
  ];

  return (
    <footer className="bg-cloudflare-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Contact info */}
        <div className="flex justify-between items-center mb-12 pb-8 border-b border-gray-600">
          <div className="flex items-center space-x-2">
            <img
              className="h-8 w-auto"
              src="/images/cloudflare-logo-white.svg"
              alt="Cloudflare"
            />
          </div>
          <div className="flex items-center text-sm text-gray-300">
            <Phone className="h-4 w-4 mr-2" />
            <span>Contact sales</span>
            <span className="ml-2 text-cloudflare-orange font-medium">+44 20 3514 6970</span>
          </div>
        </div>

        {/* Footer links */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {footerSections.map((section, index) => (
            <div key={index} className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div className="pt-8 border-t border-gray-600">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-wrap items-center space-x-6 text-sm text-gray-400">
              <span>© 2024 Cloudflare, Inc.</span>
              <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Cookie Policy</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Trademark</a>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex space-x-3">
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                  <span className="sr-only">Twitter</span>
                  <div className="w-5 h-5 bg-gray-400 rounded"></div>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                  <span className="sr-only">LinkedIn</span>
                  <div className="w-5 h-5 bg-gray-400 rounded"></div>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                  <span className="sr-only">Facebook</span>
                  <div className="w-5 h-5 bg-gray-400 rounded"></div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;