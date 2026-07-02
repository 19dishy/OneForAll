import React, { useState } from 'react';
import { Scissors, Clock, User, Calendar, Phone, CheckCircle, ArrowLeft, Star, ArrowRight, ShieldCheck } from 'lucide-react';
import { BarberService, BARBER_SERVICES, BARBER_STAFF, BarberStaff } from '../data';
import { BarberBooking } from '../types';

interface BarberDashboardProps {
  onBack: () => void;
  onAddBooking: (booking: BarberBooking) => void;
  onAddPoints: (pts: number) => void;
  customerName?: string;
}

export default function BarberDashboard({ onBack, onAddBooking, onAddPoints, customerName: initialCustomerName }: BarberDashboardProps) {
  const [selectedService, setSelectedService] = useState<BarberService | null>(BARBER_SERVICES[0]);
  const [selectedBarber, setSelectedBarber] = useState<BarberStaff | null>(BARBER_STAFF[0]);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [customerName, setCustomerName] = useState(initialCustomerName || 'Alexandra Thorne');
  const [customerPhone, setCustomerPhone] = useState('+1 (555) 902-1000');
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastBookingId, setLastBookingId] = useState('');

  // Generate 6 upcoming days
  const getDates = () => {
    const dates = [];
    const options: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric' };
    for (let i = 0; i < 6; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push({
        iso: d.toISOString().split('T')[0],
        formatted: d.toLocaleDateString('en-US', options),
      });
    }
    return dates;
  };

  const dates = getDates();

  const timeSlots = [
    '09:00 AM',
    '10:30 AM',
    '12:00 PM',
    '01:30 PM',
    '03:00 PM',
    '04:30 PM',
    '06:00 PM',
  ];

  // Initialize selected date
  React.useEffect(() => {
    if (dates.length > 0 && !selectedDate) {
      setSelectedDate(dates[0].iso);
    }
  }, [dates, selectedDate]);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService || !selectedBarber || !selectedDate || !selectedTime || !customerName.trim() || !customerPhone.trim()) {
      return;
    }

    const bookingId = `BAR-${Math.floor(100000 + Math.random() * 900000)}`;

    const newBooking: BarberBooking = {
      id: bookingId,
      serviceName: selectedService.name,
      price: selectedService.price,
      barberName: selectedBarber.name,
      barberAvatar: selectedBarber.avatar,
      date: selectedDate,
      timeSlot: selectedTime,
      customerName,
      customerPhone,
      status: 'upcoming',
      createdAt: new Date().toISOString(),
    };

    onAddBooking(newBooking);
    onAddPoints(100); // 100 loyalty points for haircut
    setLastBookingId(bookingId);
    setShowSuccess(true);
  };

  return (
    <div className="bg-neutral-950 text-white min-h-screen py-8 animate-fade-in" id="barber-dashboard">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Navigation */}
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-bold text-neutral-400 hover:text-amber-400 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portal</span>
          </button>
          
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-1 rounded-full font-bold">
              Barber Exclusive
            </span>
          </div>
        </div>

        {/* Hero Section */}
        <div className="relative rounded-2xl overflow-hidden mb-12 border border-neutral-800 h-[280px] sm:h-[350px]">
          <img 
            src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1200" 
            alt="Barber Heritage Shop" 
            className="w-full h-full object-cover brightness-[0.35]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-end max-w-2xl bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
              Heritage Barber Lounge
            </h1>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Step into an era of meticulous detailing. Our master artisans combine classical hot-razor straight strokes with tailored hair geometry to sculpt your signature aesthetic.
            </p>
          </div>
        </div>

        {/* Main Interface Columns */}
        {showSuccess ? (
          /* SUCCESS STATE PANEL */
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 max-w-2xl mx-auto text-center animate-fade-in space-y-6">
            <div className="w-16 h-16 bg-amber-500/10 text-amber-400 rounded-full flex items-center justify-center mx-auto border border-amber-500/20">
              <CheckCircle className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-white mb-2">Grooming Appointment Secured!</h2>
              <p className="text-xs text-neutral-400">
                A confirmation text has been dispatched to your mobile. Present your digital ticket receipt below at checkout.
              </p>
            </div>

            {/* Simulated Receipt Ticket */}
            <div className="bg-neutral-950 rounded-xl p-6 border border-neutral-800 text-left max-w-md mx-auto space-y-4 relative overflow-hidden">
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-neutral-900" />
              <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-neutral-900" />
              
              <div className="flex justify-between border-b border-neutral-800 pb-3">
                <div>
                  <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-bold">Ticket Receipt ID</span>
                  <p className="font-mono text-sm font-bold text-amber-400">{lastBookingId}</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-bold">Status</span>
                  <p className="text-xs font-bold text-green-400 flex items-center justify-end gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Confirmed</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-neutral-500 block text-[9px] uppercase font-bold">Client</span>
                  <p className="font-semibold">{customerName}</p>
                </div>
                <div>
                  <span className="text-neutral-500 block text-[9px] uppercase font-bold">Barber Artisan</span>
                  <p className="font-semibold">{selectedBarber?.name}</p>
                </div>
                <div>
                  <span className="text-neutral-500 block text-[9px] uppercase font-bold">Service Ritual</span>
                  <p className="font-semibold truncate">{selectedService?.name}</p>
                </div>
                <div>
                  <span className="text-neutral-500 block text-[9px] uppercase font-bold">Date & Time Slot</span>
                  <p className="font-semibold text-amber-100">
                    {dates.find(d => d.iso === selectedDate)?.formatted} at {selectedTime}
                  </p>
                </div>
              </div>

              <div className="border-t border-neutral-800 pt-3 flex items-center justify-between font-bold">
                <span className="text-neutral-400 text-xs">Accrued Points Reward</span>
                <span className="text-amber-400 text-xs">+100 VIP Points</span>
              </div>
              
              <div className="border-t border-dashed border-neutral-800 pt-3 flex items-center justify-between font-bold">
                <span className="text-white text-xs">Total Amount</span>
                <span className="text-amber-400 text-lg">${selectedService?.price}.00</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
              <button
                onClick={() => {
                  setShowSuccess(false);
                  setCustomerName('Alexandra Thorne');
                  setSelectedTime('');
                }}
                className="px-6 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Schedule Another Service
              </button>
              <button
                onClick={onBack}
                className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Return to Portal
              </button>
            </div>
          </div>
        ) : (
          /* BOOKING SCHEDULER BOARD */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Content Column - Service & Artisan Selection */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Select Service Ritual */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                  <Scissors className="w-5 h-5 text-amber-400" />
                  <span>1. Select Service Ritual</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {BARBER_SERVICES.map((serv) => (
                    <button
                      key={serv.id}
                      onClick={() => setSelectedService(serv)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                        selectedService?.id === serv.id
                          ? 'bg-amber-500/10 border-amber-500 text-white shadow-[0_0_15px_rgba(197,155,109,0.15)]'
                          : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                      }`}
                    >
                      <div className="flex items-start justify-between w-full mb-1">
                        <span className="font-bold text-xs">{serv.name}</span>
                        <span className="font-mono text-amber-400 font-bold text-xs">${serv.price}</span>
                      </div>
                      <p className="text-[11px] text-neutral-400 leading-normal mb-3">
                        {serv.description}
                      </p>
                      <span className="text-[10px] text-neutral-500 flex items-center gap-1 font-semibold mt-auto">
                        <Clock className="w-3.5 h-3.5 text-amber-500" />
                        {serv.duration}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Select Master Barber Artisan */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                  <User className="w-5 h-5 text-amber-400" />
                  <span>2. Select Master Barber Artisan</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {BARBER_STAFF.map((barb) => (
                    <button
                      key={barb.id}
                      onClick={() => setSelectedBarber(barb)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col items-center text-center ${
                        selectedBarber?.id === barb.id
                          ? 'bg-amber-500/10 border-amber-500 text-white shadow-[0_0_15px_rgba(197,155,109,0.15)]'
                          : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                      }`}
                    >
                      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-neutral-800 mb-3 shrink-0">
                        <img 
                          src={barb.avatar} 
                          alt={barb.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <h4 className="font-bold text-xs text-white">{barb.name}</h4>
                      <p className="text-[10px] text-amber-400/80 font-medium mb-1">{barb.role}</p>
                      
                      {/* Rating block */}
                      <div className="flex items-center gap-1 text-[10px] text-amber-400 mb-2 font-bold">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{barb.rating}</span>
                        <span className="text-neutral-500 font-medium">({barb.reviews})</span>
                      </div>
                      
                      <p className="text-[10px] text-neutral-400 leading-normal line-clamp-2">
                        {barb.bio}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Booking Sidebar Column */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 pb-3 border-b border-neutral-800">
                  Appointment Details
                </h3>

                {/* Calendar Date Picker */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-neutral-400 block flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-500" />
                    Select Date
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {dates.map((d) => (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => setSelectedDate(d.iso)}
                        className={`py-2 px-1 rounded-lg text-[10px] font-bold text-center border transition-all cursor-pointer ${
                          selectedDate === d.iso
                            ? 'bg-amber-500 text-black border-amber-500 font-extrabold'
                            : 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                        }`}
                      >
                        {d.formatted.split(',')[0]}
                        <span className="block text-xs font-black mt-0.5">{d.formatted.split(' ')[1]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slots Picker */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-neutral-400 block flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-500" />
                    Select Time Slot
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((ts) => (
                      <button
                        key={ts}
                        type="button"
                        onClick={() => setSelectedTime(ts)}
                        className={`py-1.5 rounded-lg text-[10px] font-bold text-center border transition-all cursor-pointer ${
                          selectedTime === ts
                            ? 'bg-amber-500 text-black border-amber-500 font-extrabold'
                            : 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                        }`}
                      >
                        {ts}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Form Inputs for Details */}
                <form onSubmit={handleBook} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-neutral-400 block">
                      Client Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-xs outline-none focus:border-amber-500 transition-colors text-white font-semibold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-neutral-400 block flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      Contact Mobile
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="e.g. +1 (555) 000-0000"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-xs outline-none focus:border-amber-500 transition-colors text-white font-mono"
                    />
                  </div>

                  {/* Pricing Summary statement */}
                  <div className="pt-4 border-t border-neutral-800 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Grooming Ritual</span>
                      <span className="font-semibold text-neutral-200 truncate max-w-[150px]">{selectedService?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Master Artisan</span>
                      <span className="font-semibold text-neutral-200">{selectedBarber?.name}</span>
                    </div>
                    <div className="flex justify-between text-amber-400 font-bold pt-2 border-t border-neutral-800 text-sm">
                      <span>Total Price</span>
                      <span>${selectedService ? selectedService.price : 0}.00</span>
                    </div>
                  </div>

                  {/* Submission triggers */}
                  <button
                    type="submit"
                    disabled={!selectedDate || !selectedTime || !customerName.trim() || !customerPhone.trim()}
                    className="w-full mt-2 py-3 px-4 bg-amber-500 hover:bg-amber-600 disabled:opacity-45 disabled:hover:bg-amber-500 text-black text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Secure Booking Now</span>
                    <ArrowRight className="w-4 h-4" />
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
