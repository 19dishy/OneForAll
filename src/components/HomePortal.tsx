import React, { useState, useEffect } from 'react';
import { Scissors, ShoppingBag, Bed, Activity, ArrowRight, Heart, Sparkles, Zap, Leaf, Headphones, ChevronLeft, ChevronRight, HelpCircle, Star, Calendar } from 'lucide-react';
import { ServiceType } from '../types';

interface HomePortalProps {
  setService: (service: ServiceType) => void;
  onOpenLoyalty: () => void;
  onOpenConcierge: () => void;
}

export default function HomePortal({ setService, onOpenLoyalty, onOpenConcierge }: HomePortalProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 28, seconds: 15 });
  const [showEcoModal, setShowEcoModal] = useState(false);

  // Dynamic Carousel Banner Slides
  const slides = [
    {
      badge: 'Barber Exclusive',
      title: '20% Off Barber Services',
      description: 'Experience the pinnacle of grooming heritage. Limited time offer for our premium members.',
      buttonText: 'Book Appointment',
      image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1200',
      action: () => setService('barber'),
    },
    {
      badge: 'Organic Vitality',
      title: '15% Off Your First Basket',
      description: 'Discover peak biological sourdoughs, local sweet strawberries, and cold-pressed citrus juices.',
      buttonText: 'Shop Fresh Grocery',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200',
      action: () => setService('grocery'),
    },
    {
      badge: 'Hospitality Sanctuary',
      title: 'Complimentary Late Checkout',
      description: 'Extend your escape. Book a deluxe suite featuring solid teak styling and private garden patios.',
      buttonText: 'Discover Stays',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
      action: () => setService('hotel'),
    }
  ];

  // Carousel slide intervals
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Flash Deals Countdown Timer simulation ticking down
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 4, minutes: 28, seconds: 15 }; // Reset timer
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in" id="portal-main">
      
      {/* 1. Large Hero Carousel Banner Block */}
      <section className="relative rounded-3xl overflow-hidden mb-12 shadow-lg border border-stone-150 h-[380px] sm:h-[450px]" id="hero-carousel">
        
        {/* Slides list */}
        <div className="absolute inset-0 w-full h-full">
          {slides.map((slide, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === activeSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover brightness-[0.45]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 p-6 sm:p-12 flex flex-col justify-end max-w-2xl bg-gradient-to-t from-stone-950/95 via-stone-950/30 to-transparent text-white">
                <div>
                  <span className="inline-block bg-amber-500 text-black text-[9px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-3.5 shadow-sm">
                    {slide.badge}
                  </span>
                  <h2 className="text-3xl sm:text-4.5xl font-black tracking-tight leading-tight mb-2 text-white">
                    {slide.title}
                  </h2>
                  <p className="text-stone-300 text-xs sm:text-sm leading-relaxed mb-6 font-medium max-w-lg">
                    {slide.description}
                  </p>
                  
                  <button
                    onClick={slide.action}
                    className="px-6 py-3 bg-neutral-900 hover:bg-black border border-white/20 hover:border-amber-400 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 group shadow-lg cursor-pointer active:scale-95"
                  >
                    <span>{slide.buttonText}</span>
                    <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Manual navigation arrows */}
        <button
          onClick={() => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4.5 h-4.5" />
        </button>
        <button
          onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4.5 h-4.5" />
        </button>

        {/* Carousel indicator lines (bottom center) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeSlide ? 'w-8 bg-amber-500' : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>

      </section>


      {/* 2. Explore Categories Grid Block */}
      <section className="mb-14" id="explore-categories">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-black tracking-tight text-stone-900">Explore Categories</h3>
            <p className="text-xs text-stone-400 mt-0.5">Explore premium grooming, organic delivery and hotel bookings</p>
          </div>
          
          <button 
            onClick={() => setService('barber')} // Arbitrary start link
            className="text-xs font-black text-stone-500 hover:text-purple-700 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <span>View all services</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          {/* Barber card */}
          <div 
            onClick={() => setService('barber')}
            className="group bg-white rounded-2xl border border-stone-150 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            id="barber-category-card"
          >
            <div className="h-44 sm:h-52 overflow-hidden relative bg-stone-100">
              <img 
                src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=500" 
                alt="Hair Styling Barber" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              {/* Scissors badge icon (top right yellow) */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-amber-400 text-black flex items-center justify-center font-bold shadow-md">
                <Scissors className="w-4 h-4" />
              </div>
            </div>
            <div className="p-4 bg-stone-50/50">
              <h4 className="font-extrabold text-stone-900 text-xs">Barber</h4>
              <span className="text-[10px] text-stone-400 font-bold group-hover:text-purple-700 transition-colors flex items-center gap-0.5 mt-1">
                Book Now &gt;
              </span>
            </div>
          </div>

          {/* Grocery card */}
          <div 
            onClick={() => setService('grocery')}
            className="group bg-white rounded-2xl border border-stone-150 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            id="grocery-category-card"
          >
            <div className="h-44 sm:h-52 overflow-hidden relative bg-stone-100">
              <img 
                src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=500" 
                alt="Organic Juices Basket" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              {/* Grocery badge icon (top right yellow) */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-amber-400 text-black flex items-center justify-center font-bold shadow-md">
                <ShoppingBag className="w-4 h-4" />
              </div>
            </div>
            <div className="p-4 bg-stone-50/50">
              <h4 className="font-extrabold text-stone-900 text-xs">Grocery</h4>
              <span className="text-[10px] text-stone-400 font-bold group-hover:text-purple-700 transition-colors flex items-center gap-0.5 mt-1">
                Shop Now &gt;
              </span>
            </div>
          </div>

          {/* Hotel card */}
          <div 
            onClick={() => setService('hotel')}
            className="group bg-white rounded-2xl border border-stone-150 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            id="hotel-category-card"
          >
            <div className="h-44 sm:h-52 overflow-hidden relative bg-stone-100">
              <img 
                src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=500" 
                alt="Luxury Hotel Lobby" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              {/* Hotel badge icon (top right yellow) */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-amber-400 text-black flex items-center justify-center font-bold shadow-md">
                <Bed className="w-4 h-4" />
              </div>
            </div>
            <div className="p-4 bg-stone-50/50">
              <h4 className="font-extrabold text-stone-900 text-xs">Hotel</h4>
              <span className="text-[10px] text-stone-400 font-bold group-hover:text-purple-700 transition-colors flex items-center gap-0.5 mt-1">
                Discover Stays &gt;
              </span>
            </div>
          </div>

          {/* Medico card */}
          <div 
            onClick={() => setService('medico')}
            className="group bg-white rounded-2xl border border-stone-150 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            id="medico-category-card"
          >
            <div className="h-44 sm:h-52 overflow-hidden relative bg-stone-100">
              <img 
                src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=500" 
                alt="Stethoscope and jar" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              {/* Medico badge icon (top right yellow) */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-amber-400 text-black flex items-center justify-center font-bold shadow-md">
                <Activity className="w-4 h-4" />
              </div>
            </div>
            <div className="p-4 bg-stone-50/50">
              <h4 className="font-extrabold text-stone-900 text-xs">Medico</h4>
              <span className="text-[10px] text-stone-400 font-bold group-hover:text-purple-700 transition-colors flex items-center gap-0.5 mt-1">
                Order Now &gt;
              </span>
            </div>
          </div>

        </div>
      </section>


      {/* 3. Featured Highlights Block */}
      <section className="mb-14" id="featured-highlights">
        <h3 className="text-lg font-black tracking-tight text-stone-900 mb-6">Featured Highlights</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          
          {/* Large Loyalty Rewards card (left) */}
          <div 
            className="relative rounded-3xl overflow-hidden border border-stone-150 h-[380px] flex flex-col justify-end p-6 sm:p-8"
            id="rewards-highlight-card"
          >
            <img 
              src="https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=600" 
              alt="Grooming Wellness Cosmetics" 
              className="absolute inset-0 w-full h-full object-cover brightness-[0.55]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent pointer-events-none" />
            
            <div className="relative z-10 space-y-4 max-w-md text-white">
              <h4 className="text-2xl font-black text-white leading-tight">Loyalty Rewards</h4>
              <p className="text-stone-200 text-xs leading-relaxed font-medium">
                Earn points on every cut, grocery run, and hotel booking. Join our elite circle today and swap tokens for espresso or late-checkout vouchers.
              </p>
              
              <button
                onClick={onOpenLoyalty}
                className="px-5 py-2.5 bg-white hover:bg-stone-100 text-black text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1 cursor-pointer active:scale-95"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Highlights: Flash deals yellow box + sustainability + concierge */}
          <div className="grid grid-rows-2 gap-6">
            
            {/* Flash Deals Card (yellow bg, lightning icon on the right) */}
            <div 
              className="bg-amber-400 rounded-3xl p-6 sm:p-8 flex items-center justify-between border border-amber-500/10 shadow-sm relative overflow-hidden group"
              id="flash-deals-card"
            >
              <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
              
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 bg-black/10 px-2.5 py-1 rounded-full text-[9px] uppercase tracking-wider font-extrabold text-amber-950 w-max">
                  <span>Limited Time Event</span>
                </div>
                
                <h4 className="text-xl font-black text-amber-950 leading-tight">Flash Deals</h4>
                <p className="text-amber-900 text-xs font-semibold leading-none">
                  Every Friday at 4 PM. Deals release soon:
                </p>

                {/* Countdown display */}
                <div className="flex items-center gap-2 pt-1 font-mono text-sm font-black text-amber-950">
                  <div className="bg-amber-950 text-amber-400 px-2 py-1 rounded-lg">
                    {timeLeft.hours.toString().padStart(2, '0')}h
                  </div>
                  <span>:</span>
                  <div className="bg-amber-950 text-amber-400 px-2 py-1 rounded-lg">
                    {timeLeft.minutes.toString().padStart(2, '0')}m
                  </div>
                  <span>:</span>
                  <div className="bg-amber-950 text-amber-400 px-2 py-1 rounded-lg">
                    {timeLeft.seconds.toString().padStart(2, '0')}s
                  </div>
                </div>
              </div>

              {/* Large Lightning bolt symbol */}
              <Zap className="w-16 h-16 text-amber-950 opacity-90 stroke-[1.5] group-hover:scale-110 transition-transform duration-300" />
            </div>

            {/* Bottom Row grid (Sustainable & Concierge) */}
            <div className="grid grid-cols-2 gap-6">
              
              {/* Sustainable Card (leaf icon, clean look) */}
              <div 
                onClick={() => setShowEcoModal(true)}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-150 hover:border-emerald-300 transition-all cursor-pointer shadow-sm text-left flex flex-col justify-between"
                id="sustainable-card"
              >
                <div className="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                  <Leaf className="w-4.5 h-4.5" />
                </div>
                
                <div>
                  <h4 className="text-xs font-black text-stone-900 uppercase tracking-wide">Sustainable</h4>
                  <p className="text-[10px] text-stone-400 font-semibold mt-0.5">Eco-friendly choices</p>
                </div>
              </div>

              {/* Concierge Card (expert help headset icon) */}
              <div 
                onClick={onOpenConcierge}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-150 hover:border-purple-300 transition-all cursor-pointer shadow-sm text-left flex flex-col justify-between group"
                id="concierge-card"
              >
                <div className="w-9 h-9 rounded-full bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-700 group-hover:bg-purple-900 group-hover:text-white transition-colors">
                  <Headphones className="w-4.5 h-4.5" />
                </div>
                
                <div>
                  <h4 className="text-xs font-black text-stone-900 uppercase tracking-wide">Concierge</h4>
                  <p className="text-[10px] text-stone-400 font-semibold mt-0.5">24/7 Expert help</p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Sustainable Information Dialog Overlay */}
      {showEcoModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-stone-200 p-6 max-w-md w-full space-y-4 shadow-2xl animate-fade-in">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 text-emerald-600">
                <Leaf className="w-5 h-5" />
                <h4 className="font-extrabold text-stone-950 text-sm">Our Carbon-Negative Guarantee</h4>
              </div>
              <button 
                onClick={() => setShowEcoModal(false)}
                className="p-1 rounded-full hover:bg-stone-100 text-stone-400 cursor-pointer"
              >
                &times;
              </button>
            </div>
            
            <div className="space-y-3 text-xs leading-relaxed text-stone-600 font-medium">
              <p>
                At <strong className="text-stone-900">OneForAll</strong>, luxury does not compromise environmental integrity. Every action of our verticals is certified sustainable:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-stone-500">
                <li><strong className="text-stone-700">Barber Carbon Neutrality:</strong> Hair clippings are collected and sent to local bio-compositing stations to support regional soil nourishment.</li>
                <li><strong className="text-stone-700">Farm-to-Door Sourcing:</strong> All groceries originate from carbon-neutral organic family farms situated under 100 miles from local nodes.</li>
                <li><strong className="text-stone-700">Residences:</strong> Our boutique hotel is engineered using sustainable timber, solar grids, and fully biodegradable organic bamboo materials.</li>
              </ul>
            </div>

            <button
              onClick={() => setShowEcoModal(false)}
              className="w-full mt-2 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
            >
              Close Carbon Statement
            </button>
          </div>
        </div>
      )}

    </main>
  );
}
