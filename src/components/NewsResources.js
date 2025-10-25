import React from 'react';
import { ArrowRight } from 'lucide-react';

const NewsResources = () => {
  const categories = [
    { name: 'What\'s new', active: true },
    { name: 'Insights', active: false },
    { name: 'Library', active: false },
    { name: 'Events', active: false },
  ];

  const newsItems = [
    {
      category: 'BLOG',
      title: 'Cloudflare named a Challenger in 2024 Gartner Magic Quadrant for SASE Platforms',
      date: 'Read report',
      image: '/images/news-1.jpg',
      color: 'bg-cloudflare-orange'
    },
    {
      category: 'BLOG',
      title: 'Cloudflare named a Challenger in 2024 Gartner Magic Quadrant for SASE Platforms',
      date: 'Read report',
      image: '/images/news-2.jpg',
      color: 'bg-cloudflare-orange'
    },
    {
      category: 'ANNOUNCEMENT',
      title: 'Announcing Cloudflare\'s top per-threat-type insights for Q3 2024',
      date: 'Learn more',
      image: '/images/news-3.jpg',
      color: 'bg-yellow-500'
    },
    {
      category: 'WEBINAR',
      title: 'Join our expert-led webinar on emerging security threats and solutions',
      date: 'Register',
      image: '/images/news-4.jpg',
      color: 'bg-gray-600'
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
            News and resources
          </h2>
          
          {/* Category tabs */}
          <div className="flex space-x-8 border-b border-gray-200">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  category.active
                    ? 'border-cloudflare-orange text-cloudflare-orange'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* News grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {newsItems.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="space-y-4">
                {/* Image placeholder */}
                <div className={`aspect-video ${item.color} rounded-lg flex items-center justify-center`}>
                  <div className="w-16 h-16 bg-white bg-opacity-30 rounded-lg flex items-center justify-center">
                    <div className="w-8 h-8 bg-white rounded"></div>
                  </div>
                </div>
                
                {/* Content */}
                <div className="space-y-2">
                  <div className="text-xs font-medium text-cloudflare-orange uppercase tracking-wide">
                    {item.category}
                  </div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-cloudflare-orange transition-colors duration-200 line-clamp-3">
                    {item.title}
                  </h3>
                  <div className="flex items-center text-sm text-cloudflare-blue hover:underline">
                    {item.date}
                    <ArrowRight className="ml-1 h-3 w-3" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center">
          <div className="flex space-x-2">
            <div className="w-2 h-2 bg-cloudflare-orange rounded-full"></div>
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsResources;