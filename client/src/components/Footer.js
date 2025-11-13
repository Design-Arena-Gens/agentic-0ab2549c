import React from 'react';
import { Heart, Leaf } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-ayurvedic-dark text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Leaf className="text-ayurvedic-accent" size={24} />
              <span className="text-xl font-display font-bold">AnnapurnaAI</span>
            </div>
            <p className="text-gray-300 text-sm">
              Ancient Indian wisdom meets modern AI for personalized health and nutrition guidance.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="/" className="hover:text-ayurvedic-accent transition-colors">Home</a></li>
              <li><a href="/remedies" className="hover:text-ayurvedic-accent transition-colors">Remedies</a></li>
              <li><a href="/dashboard" className="hover:text-ayurvedic-accent transition-colors">Dashboard</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">About Ayurveda</h3>
            <p className="text-gray-300 text-sm">
              Ayurveda is a 5,000-year-old system of natural healing that has its origins in the Vedic culture of India.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p className="flex items-center justify-center space-x-1">
            <span>Made with</span>
            <Heart size={16} className="text-red-400 fill-current" />
            <span>for holistic wellness</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
