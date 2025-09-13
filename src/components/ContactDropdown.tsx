import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Instagram, ChevronDown } from 'lucide-react';

interface ContactDropdownProps {
  buttonText?: string;
  className?: string;
}

const ContactDropdown: React.FC<ContactDropdownProps> = ({ 
  buttonText = "Find more",
  className = ""
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const contactOptions = [
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      url: 'http://wa.me/+23409126384890',
      color: 'text-green-600',
      hoverColor: 'hover:bg-green-50'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://www.instagram.com/lydias_luxurious_store/',
      color: 'text-pink-600',
      hoverColor: 'hover:bg-pink-50'
    }
  ];

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-4 rounded-xl font-medium hover:from-purple-700 hover:to-purple-800 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2"
      >
        <span>{buttonText}</span>
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-50 animate-slide-up">
          <div className="py-2">
            {contactOptions.map((option) => (
              <a
                key={option.name}
                href={option.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 transition-colors duration-200 ${option.hoverColor}`}
              >
                <option.icon className={`h-5 w-5 ${option.color} animate-pulse-gentle hover:animate-none hover:scale-110 transition-transform duration-200`} />
                <span className="font-medium text-gray-800">{option.name}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactDropdown;