import React, { useState } from 'react';
import { Bed, Users, Calendar, ArrowLeft, Star, Heart, Check, Sparkles, Building, CheckCircle, ShieldCheck } from 'lucide-react';
import { HOTEL_ROOMS, HotelRoom } from '../data';
import { HotelBooking } from '../types';

interface HotelDashboardProps {
  onBack: () => void;
  onAddHotelBooking: (booking: HotelBooking) => void;
  onAddPoints: (pts: number) => void;
  customerName?: string;
  customerEmail?: string;
}

export default function HotelDashboard({ onBack, onAddHotelBooking, onAddPoints, customerName: initialCustomerName, customerEmail: initialCustomerEmail }: HotelDashboardProps) {
  const [checkIn, setCheckIn] = useState('2026-07-10');
  const [checkOut, setCheckOut] = useState('2026-07-14');
  const [guests, setGuests] = useState(2);
  const [selectedRoom, setSelectedRoom] = useState<HotelRoom | null>(HOTEL_ROOMS[0]);
  const [customerName, setCustomerName] = useState(initialCustomerName || 'Alexandra Thorne');
  const [customerEmail, setCustomerEmail] = useState(initialCustomerEmail || 'alexandra@thorne-lifestyle.com');
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastBookingId, setLastBookingId] = useState('');

  // Calculate difference in days (nights)
  const calculateNights = () => {
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const diff = d2.getTime() - d1.getTime();
    const nights = Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    return isNaN(nights) ? 1 : nights;
  };

  const nights = calculateNights();
  const roomPrice = selectedRoom ? selectedRoom.pricePerNight : 0;
  const subtotal = roomPrice * nights;
  const resortFee = 35 * nights; // $35 luxury resort spa access fee per night
  const tax = Math.floor(subtotal * 0.12); // 12% luxury accommodation tax
  const totalAmount = subtotal + resortFee + tax;

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoom || !checkIn || !checkOut || !customerName.trim() || !customerEmail.trim()) return;

    const bookingId = `HTL-${Math.floor(100000 + Math.random() * 900000)}`;

    const newBooking: HotelBooking = {
      id: bookingId,
      roomName: selectedRoom.name,
      pricePerNight: selectedRoom.pricePerNight,
      nights,
      totalPrice: totalAmount,
      checkIn,
      checkOut,
      guests,
      customerName,
      customerEmail,
      status: 'upcoming',
      createdAt: new Date().toISOString(),
    };

    onAddHotelBooking(newBooking);
    onAddPoints(300); // 300 points for a luxurious escape
    setLastBookingId(bookingId);
    setShowSuccess(true);
  };

  return (
    <div className="bg-stone-50 text-stone-800 min-h-screen py-8 animate-fade-in" id="hotel-dashboard">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Controls */}
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-bold text-stone-500 hover:text-amber-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portal</span>
          </button>
          
          <span className="text-[10px] uppercase bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-full font-bold">
            Serene Luxury Hotel
          </span>
        </div>

        {/* Hero Section */}
        <div className="relative rounded-2xl overflow-hidden mb-12 border border-stone-200 h-[220px] sm:h-[300px]">
          <img 
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200" 
            alt="Luxury Hotel Exterior" 
            className="w-full h-full object-cover brightness-[0.5]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-end max-w-2xl bg-gradient-to-t from-stone-900 via-stone-950/25 to-transparent text-white">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
              Serene Sanctuary & Residences
            </h1>
            <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
              Voted best architectural escape. Enjoy Michelin-starred in-room dining, solid teak wood styling, outdoor garden rain showers, and premium wellness spa access.
            </p>
          </div>
        </div>

        {showSuccess ? (
          /* SUCCESS STATE PANEL */
          <div className="bg-white border border-stone-200 rounded-2xl p-8 max-w-2xl mx-auto text-center space-y-6 shadow-xl animate-fade-in">
            <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto border border-amber-200">
              <CheckCircle className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-stone-900 mb-2">Sanctuary Stay Confirmed!</h2>
              <p className="text-xs text-stone-500">
                Your luxury concierge has prepared your check-in key. A welcome packet was sent to {customerEmail}.
              </p>
            </div>

            {/* Digital Key Ticket card */}
            <div className="bg-gradient-to-br from-stone-900 to-stone-950 rounded-2xl p-6 text-left max-w-md mx-auto space-y-5 text-white relative overflow-hidden shadow-2xl border border-stone-800">
              <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-amber-500/5 rounded-full blur-2xl" />
              
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] text-stone-400 uppercase tracking-widest font-bold">DIGITAL SUITE KEY</span>
                  <h4 className="text-sm font-extrabold text-amber-400">{selectedRoom?.name}</h4>
                </div>
                <span className="text-[10px] font-bold text-amber-400 bg-amber-400/15 border border-amber-400/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Approved</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs pt-2 border-t border-stone-800">
                <div>
                  <span className="text-stone-400 block text-[9px] uppercase font-bold">Primary Guest</span>
                  <p className="font-semibold">{customerName}</p>
                </div>
                <div>
                  <span className="text-stone-400 block text-[9px] uppercase font-bold">Reservation Ref</span>
                  <p className="font-mono text-amber-200 font-bold">{lastBookingId}</p>
                </div>
                <div>
                  <span className="text-stone-400 block text-[9px] uppercase font-bold">Check-In</span>
                  <p className="font-semibold text-stone-100">{checkIn} (3:00 PM)</p>
                </div>
                <div>
                  <span className="text-stone-400 block text-[9px] uppercase font-bold">Check-Out</span>
                  <p className="font-semibold text-stone-100">{checkOut} (11:00 AM)</p>
                </div>
              </div>

              <div className="border-t border-stone-800 pt-3 flex items-center justify-between text-xs font-semibold">
                <span className="text-stone-400">Accrued Points Reward</span>
                <span className="text-amber-400 font-bold">+300 VIP Points</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
              <button
                onClick={() => setShowSuccess(false)}
                className="px-6 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Book Another Stay
              </button>
              <button
                onClick={onBack}
                className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Return to Portal
              </button>
            </div>
          </div>
        ) : (
          /* CORE BOOKING INTERFACE */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Content Column - Rooms */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Dynamic Room List */}
              <div className="space-y-6">
                <h3 className="text-lg font-black text-stone-900 flex items-center gap-2">
                  <Building className="w-5 h-5 text-amber-500" />
                  <span>Choose Your Private Sanctuary</span>
                </h3>

                <div className="space-y-6">
                  {HOTEL_ROOMS.map((room) => (
                    <div 
                      key={room.id}
                      className={`bg-white rounded-2xl border transition-all overflow-hidden grid grid-cols-1 md:grid-cols-12 ${
                        selectedRoom?.id === room.id
                          ? 'border-amber-500 shadow-md ring-1 ring-amber-500/20'
                          : 'border-stone-200 hover:border-stone-300 shadow-sm'
                      }`}
                    >
                      {/* Image section */}
                      <div className="md:col-span-5 h-48 md:h-full min-h-[200px] relative bg-stone-100">
                        <img 
                          src={room.image} 
                          alt={room.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <button className="absolute top-3 right-3 p-1.5 bg-white/80 hover:bg-white rounded-full text-stone-600 transition-colors cursor-pointer">
                          <Heart className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Room description info */}
                      <div className="md:col-span-7 p-6 flex flex-col justify-between space-y-4">
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] text-stone-400 font-extrabold uppercase tracking-wider">{room.size} &bull; Max {room.maxGuests} Guests</span>
                            <div className="flex items-center gap-0.5 text-xs text-amber-500 font-bold">
                              <Star className="w-3.5 h-3.5 fill-current" />
                              <span>4.9</span>
                            </div>
                          </div>

                          <h4 className="text-base font-extrabold text-stone-950 mb-2">{room.name}</h4>
                          <p className="text-[11px] text-stone-500 leading-relaxed mb-3">{room.description}</p>

                          {/* Quick amenities highlights */}
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {room.amenities.slice(0, 4).map((amenity, idx) => (
                              <span key={idx} className="bg-stone-50 text-stone-600 border border-stone-200 rounded-full px-2.5 py-0.5 text-[9px] font-bold">
                                {amenity}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Interactive price & select footer */}
                        <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                          <div className="flex items-baseline gap-1">
                            <span className="text-base font-black text-stone-950 font-mono">${room.pricePerNight}</span>
                            <span className="text-[10px] text-stone-400 font-bold">/ night</span>
                          </div>

                          <button
                            onClick={() => setSelectedRoom(room)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                              selectedRoom?.id === room.id
                                ? 'bg-amber-500 text-white hover:bg-amber-600'
                                : 'bg-stone-100 hover:bg-stone-200 text-stone-800'
                            }`}
                          >
                            {selectedRoom?.id === room.id ? (
                              <>
                                <Check className="w-4 h-4" />
                                <span>Selected</span>
                              </>
                            ) : (
                              <span>Configure Stay</span>
                            )}
                          </button>
                        </div>

                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Checkout wizard */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-6">
                <h3 className="text-xs font-black uppercase tracking-wider text-stone-400 pb-3 border-b border-stone-150">
                  Configure Stay Details
                </h3>

                {/* Calendar Stays Pickers */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-black text-stone-400 block flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-amber-500" />
                      Check-In
                    </label>
                    <input
                      type="date"
                      required
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-amber-500 text-stone-800 font-semibold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-black text-stone-400 block flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-amber-500" />
                      Check-Out
                    </label>
                    <input
                      type="date"
                      required
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-amber-500 text-stone-800 font-semibold"
                    />
                  </div>
                </div>

                {/* Guest counter */}
                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-black text-stone-400 block flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-amber-500" />
                    Number of Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-xs outline-none focus:border-amber-500 text-stone-800 font-semibold cursor-pointer"
                  >
                    <option value={1}>1 Guest</option>
                    <option value={2}>2 Guests</option>
                    <option value={3}>3 Guests</option>
                    <option value={4}>4 Guests</option>
                  </select>
                </div>

                {/* Contact forms */}
                <form onSubmit={handleBook} className="space-y-4 pt-2">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-black text-stone-400 block">
                      Lead Guest Name
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-xs outline-none focus:bg-white focus:border-amber-500 transition-colors text-stone-800 font-semibold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-black text-stone-400 block">
                      Confirmation Email
                    </label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="e.g. alexandra@thorne.com"
                      className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-xs outline-none focus:bg-white focus:border-amber-500 transition-colors text-stone-800 font-medium"
                    />
                  </div>

                  {/* Pricing receipt items calculation */}
                  <div className="bg-stone-50 rounded-xl p-3 border border-stone-150 text-[11px] space-y-1.5 font-semibold text-stone-600">
                    <div className="flex justify-between">
                      <span>Rate (${selectedRoom?.pricePerNight} &times; {nights} nights)</span>
                      <span className="font-mono text-stone-800">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Luxury Wellness/Resort Fee</span>
                      <span className="font-mono text-stone-800">${resortFee.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Accommodation Occupancy Tax (12%)</span>
                      <span className="font-mono text-stone-800">${tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-stone-200 pt-1.5 flex justify-between font-bold text-stone-950 text-xs">
                      <span>Total Invoice</span>
                      <span className="font-mono text-amber-600 text-sm">${totalAmount.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1 cursor-pointer active:scale-95"
                  >
                    <Sparkles className="w-3.5 h-3.5 fill-current" />
                    <span>Secure Stay reservation</span>
                  </button>
                </form>

              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
