import React, { useState } from 'react';
import { MapPin, ChevronDown, Search, Bell, ShoppingCart, User, LogOut, Trash2, Calendar, Sparkles } from 'lucide-react';
import { ServiceType, CartItem } from '../types';

interface HeaderProps {
  currentService: ServiceType;
  setService: (service: ServiceType) => void;
  cart: CartItem[];
  toggleCart: () => void;
  ordersCount: number;
  points: number;
  location: string;
  setLocation: (loc: string) => void;
  onOpenNotifications: () => void;
  onOpenProfile: () => void;
}

export default function Header({
  currentService,
  setService,
  cart,
  toggleCart,
  ordersCount,
  points,
  location,
  setLocation,
  onOpenNotifications,
  onOpenProfile,
}: HeaderProps) {
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const locations = [
    'Beverly Hills, CA',
    'Manhattan, NY',
    'Miami Beach, FL',
    'San Francisco, CA',
    'Aspen, CO',
  ];

  // Map each service to its respective theme style
  const getHeaderThemeClasses = () => {
    switch (currentService) {
      case 'barber':
        return 'glass-header-dark border-b border-white/10 text-white';
      default:
        return 'glass-header border-b border-gray-100 text-gray-900';
    }
  };

  return (
    <header className={`sticky top-0 z-40 transition-colors duration-300 ${getHeaderThemeClasses()}`} id="app-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo & Brand Name */}
          <div className="flex items-center gap-6 shrink-0">
            <button
              onClick={() => setService('home')}
              className="flex items-center gap-1.5 focus:outline-none cursor-pointer"
              id="logo-button"
            >
              <span className={`text-2xl font-extrabold tracking-tight ${
                currentService === 'barber' ? 'text-white' : 'text-gray-900'
              }`}>
                OneForAll
              </span>
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            </button>

            {/* Location Selector */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  currentService === 'barber'
                    ? 'bg-white/5 border border-white/10 text-amber-100 hover:bg-white/10'
                    : 'bg-stone-50 border border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
                id="location-picker"
              >
                <MapPin className="w-4 h-4 text-amber-500" />
                <span className="truncate max-w-[120px]">{location}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>

              {showLocationDropdown && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setShowLocationDropdown(false)}
                  />
                  <div className={`absolute top-full left-0 mt-1.5 w-56 rounded-xl shadow-lg border p-1.5 z-20 animate-fade-in ${
                    currentService === 'barber'
                      ? 'bg-neutral-900 border-neutral-800 text-white'
                      : 'bg-white border-gray-100 text-gray-800'
                  }`}>
                    <p className={`text-[10px] uppercase tracking-wider font-extrabold px-3 py-1.5 opacity-50`}>
                      Select Region
                    </p>
                    {locations.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => {
                          setLocation(loc);
                          setShowLocationDropdown(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                          location === loc
                            ? currentService === 'barber'
                              ? 'bg-amber-500/20 text-amber-400'
                              : 'bg-purple-50 text-purple-700'
                            : currentService === 'barber'
                              ? 'hover:bg-white/5'
                              : 'hover:bg-stone-50'
                        }`}
                      >
                        {loc}
                        {location === loc && <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Center Search Bar */}
          <div className="flex-1 max-w-lg hidden sm:block relative">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder={
                  currentService === 'barber'
                    ? 'Search barbers, styles, packages...'
                    : currentService === 'grocery'
                      ? 'Search artisan sourdough, fresh juices...'
                      : currentService === 'hotel'
                        ? 'Search deluxe suites, luxury amenities...'
                        : currentService === 'medico'
                          ? 'Search vitamins, electrolytes, relief balms...'
                          : 'Search for luxury, fresh, or comfortable stays...'
                }
                className={`w-full pl-10 pr-4 py-2 text-xs rounded-full border outline-none transition-all duration-300 ${
                  currentService === 'barber'
                    ? 'bg-neutral-900/80 border-neutral-800 text-white placeholder-neutral-500 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20'
                    : 'bg-stone-50 border-stone-200 text-stone-800 placeholder-stone-400 focus:bg-white focus:border-purple-400 focus:ring-1 focus:ring-purple-200'
                }`}
                id="search-input"
              />
            </div>
          </div>

          {/* Right Navigation & Utility Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <nav className="flex items-center gap-1 mr-2">
              <button
                onClick={() => setService('home')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all relative cursor-pointer ${
                  currentService === 'home'
                    ? 'text-purple-700 font-extrabold'
                    : currentService === 'barber'
                      ? 'text-white/60 hover:text-white'
                      : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                Home
                {currentService === 'home' && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-purple-700" />
                )}
              </button>
              
              <button
                onClick={() => setService('home')} // Return home/scroll to categories
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  currentService === 'barber' ? 'text-white/60 hover:text-white' : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                Explore
              </button>

              <button
                onClick={() => setService('orders')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all relative cursor-pointer ${
                  currentService === 'orders'
                    ? 'text-purple-700 font-extrabold'
                    : currentService === 'barber'
                      ? 'text-white/60 hover:text-white'
                      : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                Orders
                {ordersCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                )}
              </button>
            </nav>

            {/* Loyalty points chip */}
            <div className={`hidden md:flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
              currentService === 'barber'
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : 'bg-amber-50 text-amber-700 border border-amber-200'
            }`}>
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>{points} pts</span>
            </div>

            {/* Action Icon Buttons */}
            <div className="flex items-center gap-1">
              {/* Notification Button */}
              <button
                onClick={onOpenNotifications}
                className={`p-2 rounded-full transition-colors cursor-pointer relative ${
                  currentService === 'barber' ? 'hover:bg-white/10 text-white/80 hover:text-white' : 'hover:bg-stone-100 text-stone-600 hover:text-stone-900'
                }`}
                title="Notifications"
                id="notification-button"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
              </button>

              {/* Cart Toggle */}
              <button
                onClick={toggleCart}
                className={`p-2 rounded-full transition-colors cursor-pointer relative ${
                  currentService === 'barber' ? 'hover:bg-white/10 text-white/80 hover:text-white' : 'hover:bg-stone-100 text-stone-600 hover:text-stone-900'
                }`}
                title="Cart & Items"
                id="cart-button"
              >
                <ShoppingCart className="w-4 h-4" />
                {totalCartItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[9px] font-black text-black ring-2 ring-white">
                    {totalCartItems}
                  </span>
                )}
              </button>

              {/* Profile Menu Trigger */}
              <button
                onClick={onOpenProfile}
                className={`p-1.5 rounded-full transition-colors cursor-pointer flex items-center justify-center ${
                  currentService === 'barber' ? 'hover:bg-white/10' : 'hover:bg-stone-100'
                }`}
                title="Account Settings"
                id="profile-button"
              >
                <div className={`w-7 h-7 rounded-full overflow-hidden border-2 flex items-center justify-center ${
                  currentService === 'barber' ? 'border-amber-500' : 'border-purple-600'
                }`}>
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=80"
                    alt="User Profile"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
}
