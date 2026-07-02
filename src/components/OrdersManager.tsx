import React, { useState } from 'react';
import { Calendar, Trash2, ArrowLeft, Ticket, Check, Copy, ShoppingBag, ShieldAlert, Sparkles, Clock, MapPin } from 'lucide-react';
import { BarberBooking, HotelBooking, ClaimedReward } from '../types';

interface OrdersManagerProps {
  onBack: () => void;
  barberBookings: BarberBooking[];
  hotelBookings: HotelBooking[];
  groceryOrders: Array<{ id: string; itemsCount: number; total: number; address: string; date: string }>;
  claimedRewards: ClaimedReward[];
  onCancelBarberBooking: (id: string) => void;
  onCancelHotelBooking: (id: string) => void;
  onRefundPoints: (pts: number) => void;
}

export default function OrdersManager({
  onBack,
  barberBookings,
  hotelBookings,
  groceryOrders,
  claimedRewards,
  onCancelBarberBooking,
  onCancelHotelBooking,
  onRefundPoints,
}: OrdersManagerProps) {
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  const handleCancelBarber = (booking: BarberBooking) => {
    if (window.confirm('Are you sure you want to cancel your luxury barber booking? We will refund your 100 loyalty points.')) {
      onCancelBarberBooking(booking.id);
      onRefundPoints(100);
    }
  };

  const handleCancelHotel = (booking: HotelBooking) => {
    if (window.confirm('Are you sure you want to cancel your luxury hotel booking? We will refund your 300 loyalty points.')) {
      onCancelHotelBooking(booking.id);
      onRefundPoints(300);
    }
  };

  const hasAnyRecord = 
    barberBookings.length > 0 || 
    hotelBookings.length > 0 || 
    groceryOrders.length > 0 || 
    claimedRewards.length > 0;

  return (
    <div className="bg-[#fdf7ff] text-stone-800 min-h-screen py-8 animate-fade-in" id="orders-manager">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-bold text-stone-500 hover:text-purple-700 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portal</span>
          </button>
          
          <span className="text-[10px] uppercase bg-purple-50 text-purple-700 border border-purple-200 px-2.5 py-1 rounded-full font-bold">
            Personal Lifestyle Cabinet
          </span>
        </div>

        <h2 className="text-xl font-extrabold text-stone-900 mb-8 tracking-tight">Your Digital Order & Reservations Cabinet</h2>

        {!hasAnyRecord ? (
          /* EMPTY STATE */
          <div className="bg-white border border-stone-200 rounded-2xl p-12 text-center max-w-lg mx-auto space-y-4 shadow-sm">
            <Calendar className="w-12 h-12 text-stone-300 mx-auto" />
            <div className="space-y-1">
              <h3 className="text-base font-extrabold text-stone-950">No Bookings or Purchases</h3>
              <p className="text-xs text-stone-500 leading-relaxed">
                You have no active orders in your cabinet. Book a razor line-up, reserve a wellness sanctuary penthouse, or dispatch organic bakeries to populate your portal!
              </p>
            </div>
            <button
              onClick={onBack}
              className="mt-2 px-6 py-2 bg-purple-950 hover:bg-purple-900 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
            >
              Start Exploring Services
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Scheduled Appointments & Stays */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Barber Bookings */}
              {barberBookings.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-wider text-stone-400">Scheduled Barber appointments</h3>
                  <div className="space-y-4">
                    {barberBookings.map((bk) => (
                      <div 
                        key={bk.id}
                        className="bg-neutral-900 text-white border border-neutral-800 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full overflow-hidden border border-amber-500 shrink-0">
                            <img src={bk.barberAvatar} alt={bk.barberName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <span className="text-[10px] text-amber-400 uppercase font-bold">{bk.serviceName}</span>
                            <h4 className="text-sm font-extrabold text-white mt-0.5">With {bk.barberName}</h4>
                            <p className="text-[11px] text-neutral-400 flex items-center gap-1 mt-1 font-medium">
                              <Clock className="w-3.5 h-3.5 text-amber-500" />
                              <span>{bk.date} at {bk.timeSlot}</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 justify-between border-t border-neutral-800 pt-3 md:border-0 md:pt-0">
                          <div className="text-left md:text-right">
                            <span className="text-[9px] uppercase text-neutral-500 block">Status / Paid</span>
                            <span className="font-mono text-xs font-bold text-amber-400">${bk.price} (Confirmed)</span>
                          </div>
                          <button
                            onClick={() => handleCancelBarber(bk)}
                            className="p-2 bg-neutral-800 hover:bg-red-950/40 hover:text-red-400 text-neutral-400 rounded-lg transition-colors cursor-pointer"
                            title="Cancel Booking"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Hotel Reservations */}
              {hotelBookings.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-wider text-stone-400">Luxury Sanctuary Bookings</h3>
                  <div className="space-y-4">
                    {hotelBookings.map((bk) => (
                      <div 
                        key={bk.id}
                        className="bg-white border border-stone-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm"
                      >
                        <div>
                          <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-0.5 rounded-full font-bold">
                            Sanctuary Stay
                          </span>
                          <h4 className="text-sm font-black text-stone-950 mt-2">{bk.roomName}</h4>
                          <p className="text-[11px] text-stone-500 flex items-center gap-1.5 mt-1">
                            <Calendar className="w-3.5 h-3.5 text-amber-500" />
                            <span>Stay: {bk.checkIn} to {bk.checkOut} ({bk.nights} Nights)</span>
                            <span className="text-stone-300">&bull;</span>
                            <span>{bk.guests} Guest(s)</span>
                          </p>
                        </div>

                        <div className="flex items-center gap-4 justify-between border-t border-stone-100 pt-3 md:border-0 md:pt-0">
                          <div className="text-left md:text-right">
                            <span className="text-[9px] uppercase text-stone-400 block font-bold">Res. Code / Paid</span>
                            <span className="font-mono text-xs font-black text-amber-600">
                              {bk.id} (${bk.totalPrice.toFixed(0)})
                            </span>
                          </div>
                          <button
                            onClick={() => handleCancelHotel(bk)}
                            className="p-2 bg-stone-50 hover:bg-red-50 hover:text-red-600 text-stone-400 rounded-lg border border-stone-250 transition-colors cursor-pointer"
                            title="Cancel Reservation"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Grocery Deliveries */}
              {groceryOrders.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-wider text-stone-400">Dispatched Grocery shipments</h3>
                  <div className="space-y-4">
                    {groceryOrders.map((ord) => (
                      <div 
                        key={ord.id}
                        className="bg-white border border-stone-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <ShoppingBag className="w-4.5 h-4.5 text-emerald-500" />
                            <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-bold">
                              Courier Dispatched
                            </span>
                          </div>
                          <h4 className="text-xs font-bold text-stone-800 mt-2">
                            Artisan Pantry Basket ({ord.itemsCount} items)
                          </h4>
                          <p className="text-[11px] text-stone-500 flex items-center gap-1 mt-1 font-medium">
                            <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span className="truncate max-w-sm">{ord.address}</span>
                          </p>
                        </div>

                        <div className="text-left md:text-right border-t border-stone-100 pt-3 md:border-0 md:pt-0">
                          <span className="text-[9px] uppercase text-stone-400 block font-bold">Total Payment / ID</span>
                          <span className="font-mono text-xs font-bold text-emerald-600 block">
                            ${ord.total.toFixed(2)}
                          </span>
                          <span className="text-[9px] font-mono text-stone-400 block mt-0.5">Ref: {ord.id}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Right Column: Active Claimed rewards vouchers */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-4">
                <h3 className="text-xs font-black uppercase tracking-wider text-stone-400 pb-2 border-b border-stone-150">
                  Active Rewards Vouchers
                </h3>

                {claimedRewards.length === 0 ? (
                  <div className="py-8 text-center space-y-2">
                    <Ticket className="w-8 h-8 text-stone-300 mx-auto" />
                    <p className="text-[11px] text-stone-400 font-semibold leading-relaxed max-w-[180px] mx-auto">
                      No vouchers claimed yet. Head to the loyalty portal to cash-in points!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {claimedRewards.map((vch) => {
                      const isCopied = copiedCodeId === vch.id;

                      return (
                        <div key={vch.id} className="bg-stone-50 rounded-xl p-3.5 border border-stone-200 space-y-2 relative overflow-hidden">
                          <div className="absolute right-0 top-0 w-8 h-8 bg-amber-500/5 rounded-full blur-sm" />
                          
                          <div>
                            <h5 className="font-bold text-[11px] text-stone-900 leading-tight">{vch.title}</h5>
                            <span className="text-[9px] text-stone-400 font-medium block mt-0.5">Claimed on {vch.claimedAt}</span>
                          </div>

                          <div className="flex items-center justify-between gap-1 bg-white border border-stone-200 rounded-lg p-1.5">
                            <span className="font-mono text-[10px] font-bold text-stone-700 select-all truncate">
                              {vch.code}
                            </span>
                            <button
                              onClick={() => handleCopyCode(vch.code, vch.id)}
                              className="p-1 rounded bg-stone-50 hover:bg-purple-50 text-stone-500 hover:text-purple-700 transition-colors cursor-pointer shrink-0"
                              title="Copy Code"
                            >
                              {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
