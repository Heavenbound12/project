import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onShopNow: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onShopNow }) => {
  return (
    <section className="relative bg-gradient-to-br from-purple-900 via-black to-purple-800 overflow-hidden min-h-screen flex items-center">
      {/* Background GIF */}
      <div className="absolute inset-0 z-0">
        <img
          src="/luxury by lydia gifff.gif"
          alt="Luxury by Lydia Fashion"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-black/60 to-purple-800/80"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Your Everyday
                <span className="bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent"> Luxury</span>
              </h1>
              <p className="text-xl text-purple-100 leading-relaxed max-w-lg">
                From weekday to weekend, from casual to classic. We keep it simple: accessories that go where you go and stay with you longer.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                onClick={onShopNow}
                className="group bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-4 rounded-xl font-medium hover:from-purple-700 hover:to-purple-800 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
              >
                <span>Shop Collection</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;