import React, { useState } from 'react';
import { Globe, Share2, Check, Copy } from 'lucide-react';
import { ServiceType } from '../types';

interface FooterProps {
  currentService: ServiceType;
  setService: (service: ServiceType) => void;
}

export default function Footer({ currentService, setService }: FooterProps) {
  const [copied, setCopied] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'OneForAll - Adaptive Premium Multi-Service Platform',
        text: 'Experience luxury barbering, fresh organic groceries, and high-end hotel stays in one adaptive space.',
        url: window.location.href,
      }).catch(err => console.log(err));
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setShowShareModal(true);
      setTimeout(() => {
        setCopied(false);
        setShowShareModal(false);
      }, 2000);
    }
  };

  const isDarkTheme = currentService === 'barber';

  return (
    <footer className={`border-t transition-colors duration-300 ${
      isDarkTheme 
        ? 'bg-neutral-950 border-neutral-800 text-neutral-400' 
        : 'bg-white border-stone-100 text-stone-500'
    }`} id="app-footer">
      
      {/* Top Footer Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8 md:items-center">
          
          {/* Brand Info */}
          <div className="space-y-3 max-w-sm">
            <button 
              onClick={() => setService('home')}
              className="flex items-center gap-1.5 focus:outline-none text-left cursor-pointer"
            >
              <span className={`text-xl font-extrabold tracking-tight ${
                isDarkTheme ? 'text-white' : 'text-stone-900'
              }`}>
                OneForAll
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            </button>
            <p className="text-xs leading-relaxed">
              Your premium gateway to luxury grooming, fresh living, and comfortable stays. Enjoy contextual elegance across every service.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs font-semibold">
            <button 
              onClick={() => setService('home')} 
              className={`transition-colors cursor-pointer ${isDarkTheme ? 'hover:text-white' : 'hover:text-stone-900'}`}
            >
              About
            </button>
            <button 
              onClick={() => setService('home')} 
              className={`transition-colors cursor-pointer ${isDarkTheme ? 'hover:text-white' : 'hover:text-stone-900'}`}
            >
              Services
            </button>
            <button 
              onClick={() => setService('home')} 
              className={`transition-colors cursor-pointer ${isDarkTheme ? 'hover:text-white' : 'hover:text-stone-900'}`}
            >
              Contact
            </button>
            <button 
              onClick={() => setService('home')} 
              className={`transition-colors cursor-pointer ${isDarkTheme ? 'hover:text-white' : 'hover:text-stone-900'}`}
            >
              Terms
            </button>
            <button 
              onClick={() => setService('home')} 
              className={`transition-colors cursor-pointer ${isDarkTheme ? 'hover:text-white' : 'hover:text-stone-900'}`}
            >
              Privacy
            </button>
          </div>

          {/* Icon Controls */}
          <div className="flex items-center gap-3">
            {/* Language Selector Indicator */}
            <button 
              className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                isDarkTheme 
                  ? 'border-neutral-800 bg-neutral-900/40 text-neutral-300 hover:text-white hover:border-neutral-700' 
                  : 'border-stone-200 bg-stone-50 text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
              title="Translate Platform"
            >
              <Globe className="w-4 h-4" />
            </button>

            {/* Share Platform Button */}
            <div className="relative">
              <button 
                onClick={handleShare}
                className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                  isDarkTheme 
                    ? 'border-neutral-800 bg-neutral-900/40 text-neutral-300 hover:text-white hover:border-neutral-700' 
                    : 'border-stone-200 bg-stone-50 text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                }`}
                title="Share App"
              >
                <Share2 className="w-4 h-4" />
              </button>

              {showShareModal && (
                <div className="absolute right-0 bottom-full mb-2 bg-neutral-900 text-white text-[11px] py-1.5 px-3 rounded-lg shadow-md whitespace-nowrap z-50 flex items-center gap-1.5">
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span>Copied link to clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Click to copy link</span>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Footer block */}
      <div className={`py-4 border-t ${
        isDarkTheme ? 'border-neutral-900 bg-neutral-950/60' : 'border-stone-100 bg-stone-50/50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px]">
          <span className="opacity-80">
            &copy; 2024 OneForAll Multi-Service Platform. All rights reserved.
          </span>
          <div className="flex items-center gap-4 opacity-70">
            <span>Powered by Contextual Elegance&trade;</span>
            <span className="w-1 h-1 rounded-full bg-stone-300"></span>
            <span>Version 2.4.0</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
