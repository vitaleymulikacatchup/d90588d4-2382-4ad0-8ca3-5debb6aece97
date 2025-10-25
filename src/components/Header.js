import React, { useState } from 'react';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Products', href: '#', hasDropdown: true },
    { name: 'Solutions', href: '#', hasDropdown: true },
    { name: 'Developers', href: '#', hasDropdown: true },
    { name: 'Partners', href: '#', hasDropdown: true },
    { name: 'Resources', href: '#', hasDropdown: true },
    { name: 'Company', href: '#', hasDropdown: true },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <img
                className="h-8 w-auto"
                src="/images/cloudflare-logo.svg"
                alt="Cloudflare"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                <button className="flex items-center text-gray-700 hover:text-cloudflare-orange px-3 py-2 text-sm font-medium transition-colors duration-200">
                  {item.name}
                  {item.hasDropdown && (
                    <ChevronDown className="ml-1 h-4 w-4" />
                  )}
                </button>
              </div>
            ))}
          </nav>

          {/* Right side buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center text-sm text-gray-600">
              <Phone className="h-4 w-4 mr-1" />
              <span>Contact sales</span>
              <span className="ml-2 text-cloudflare-orange font-medium">+44 20 3514 6970</span>
            </div>
            <button className="text-gray-700 hover:text-cloudflare-orange font-medium text-sm transition-colors duration-200">
              Log in
            </button>
            <button className="btn-primary text-sm">
              Sign up
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-cloudflare-orange p-2"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-2 space-y-1">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-3 py-2 text-gray-700 hover:text-cloudflare-orange font-medium"
              >
                {item.name}
              </a>
            ))}
            <div className="border-t border-gray-200 pt-4 mt-4">
              <button className="block w-full text-left px-3 py-2 text-gray-700 hover:text-cloudflare-orange font-medium">
                Log in
              </button>
              <button className="block w-full mt-2 btn-primary text-sm">
                Sign up
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;