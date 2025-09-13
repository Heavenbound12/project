import React from 'react';
import { Mail, Phone, MapPin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-black via-purple-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">Luxury by Lydia</h3>
            <p className="text-purple-200 leading-relaxed">
              Sustainable luxury accessories, designed for everyone with timeless style and lasting elegance.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/lydias_luxurious_store/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-purple-800 rounded-full hover:bg-purple-700 transition-colors duration-200"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-purple-200">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4" />
                <span>Itunubamisile87@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4" />
                <span>0807-609-9777</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 mt-1" />
                <span>21, Dosunmu Street, Haruna off College Road, Ogba.<br />Lagos</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-purple-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-purple-300 text-sm">
            © 2025 Luxury by Lydia. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-purple-300 hover:text-white text-sm transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-purple-300 hover:text-white text-sm transition-colors duration-200">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;