import React, { useState, useEffect } from 'react';
import { X, ShoppingCart, Trash2, CheckCircle, MapPin, Sparkles, Bell, Calendar, User, Trash, Settings, Headphones, LogOut } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePortal from './components/HomePortal';
import BarberDashboard from './components/BarberDashboard';
import GroceryDashboard from './components/GroceryDashboard';
import HotelDashboard from './components/HotelDashboard';
import MedicoDashboard from './components/MedicoDashboard';
import LoyaltyPortal from './components/LoyaltyPortal';
import OrdersManager from './components/OrdersManager';
import ConciergeChat from './components/ConciergeChat';
import Login from './components/Login';
import { ServiceType, CartItem, BarberBooking, HotelBooking, ClaimedReward, Product } from './types';

export default function App() {
  // Global React State with Offline Persistence (localStorage)
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const saved = localStorage.getItem('ofa_is_logged_in');
    return saved === 'true';
  });
  const [userProfile, setUserProfile] = useState<{ name: string; email: string }>(() => {
    const saved = localStorage.getItem('ofa_user_profile');
    return saved ? JSON.parse(saved) : { name: 'Alexandra Thorne', email: 'alexandra.thorne@lifestyle.com' };
  });

  const handleLogin = (name: string, email: string) => {
    setIsLoggedIn(true);
    const profile = { name, email };
    setUserProfile(profile);
    localStorage.setItem('ofa_is_logged_in', 'true');
    localStorage.setItem('ofa_user_profile', JSON.stringify(profile));
  };

  const [currentService, setCurrentService] = useState<ServiceType>('home');
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('ofa_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [barberBookings, setBarberBookings] = useState<BarberBooking[]>(() => {
    const saved = localStorage.getItem('ofa_barber_bookings');
    return saved ? JSON.parse(saved) : [];
  });
  const [hotelBookings, setHotelBookings] = useState<HotelBooking[]>(() => {
    const saved = localStorage.getItem('ofa_hotel_bookings');
    return saved ? JSON.parse(saved) : [];
  });
  const [groceryOrders, setGroceryOrders] = useState<Array<{ id: string; itemsCount: number; total: number; address: string; date: string }>>(() => {
    const saved = localStorage.getItem('ofa_grocery_orders');
    return saved ? JSON.parse(saved) : [];
  });
  const [claimedRewards, setClaimedRewards] = useState<ClaimedReward[]>(() => {
    const saved = localStorage.getItem('ofa_claimed_rewards');
    return saved ? JSON.parse(saved) : [];
  });
  const [points, setPoints] = useState<number>(() => {
    const saved = localStorage.getItem('ofa_points');
    return saved ? Number(saved) : 450; // default initial balance
  });
  const [location, setLocation] = useState<string>(() => {
    return localStorage.getItem('ofa_location') || 'Beverly Hills, CA';
  });

  // UI Drawer Control States
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showConciergeChat, setShowConciergeChat] = useState(false);

  // Cart Drawer Checkout form state
  const [cartDeliveryAddress, setCartDeliveryAddress] = useState('1045 Laurel Way, Beverly Hills, CA');
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('ofa_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('ofa_barber_bookings', JSON.stringify(barberBookings));
  }, [barberBookings]);

  useEffect(() => {
    localStorage.setItem('ofa_hotel_bookings', JSON.stringify(hotelBookings));
  }, [hotelBookings]);

  useEffect(() => {
    localStorage.setItem('ofa_grocery_orders', JSON.stringify(groceryOrders));
  }, [groceryOrders]);

  useEffect(() => {
    localStorage.setItem('ofa_claimed_rewards', JSON.stringify(claimedRewards));
  }, [claimedRewards]);

  useEffect(() => {
    localStorage.setItem('ofa_points', points.toString());
  }, [points]);

  useEffect(() => {
    localStorage.setItem('ofa_location', location);
  }, [location]);

  // Point helper modifiers
  const handleAddPoints = (amount: number) => {
    setPoints(prev => prev + amount);
  };

  const handleDeductPoints = (amount: number): boolean => {
    if (points >= amount) {
      setPoints(prev => prev - amount);
      return true;
    }
    return false;
  };

  // Cart Management Functions
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      const cartCat = product.id.startsWith('g') ? 'grocery' : 'medico';
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          image: product.image,
          category: cartCat,
        },
      ];
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.id === productId) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: Math.max(1, newQty) };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Checkouts from floating cart drawer
  const handleCartDrawerCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || !cartDeliveryAddress.trim()) return;

    const orderId = `OFA-CRT-${Math.floor(100000 + Math.random() * 900000)}`;
    const itemsSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Save as order record
    const newOrder = {
      id: orderId,
      itemsCount: cart.length,
      total: itemsSubtotal + 4.99,
      address: cartDeliveryAddress,
      date: new Date().toLocaleDateString(),
    };

    setGroceryOrders(prev => [newOrder, ...prev]);
    handleAddPoints(Math.floor(itemsSubtotal * 2)); // 2 points per dollar spent
    setCart([]);
    setCheckoutSuccess(true);
    setTimeout(() => {
      setCheckoutSuccess(false);
      setShowCartDrawer(false);
    }, 2500);
  };

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Cancellation helpers
  const handleCancelBarberBooking = (id: string) => {
    setBarberBookings(prev => prev.filter(b => b.id !== id));
  };

  const handleCancelHotelBooking = (id: string) => {
    setHotelBookings(prev => prev.filter(b => b.id !== id));
  };

  // Reset all local storage values (sim simulation debug tools)
  const handleResetApp = () => {
    if (window.confirm('Reset all simulated orders, points, and cart settings?')) {
      localStorage.clear();
      setCart([]);
      setBarberBookings([]);
      setHotelBookings([]);
      setGroceryOrders([]);
      setClaimedRewards([]);
      setPoints(450);
      setLocation('Beverly Hills, CA');
      setShowProfileModal(false);
      setCurrentService('home');
    }
  };

  // Dynamic Routing Engine based on currentService state
  const renderActiveView = () => {
    switch (currentService) {
      case 'barber':
        return (
          <BarberDashboard
            onBack={() => setCurrentService('home')}
            onAddBooking={(bk) => setBarberBookings(prev => [bk, ...prev])}
            onAddPoints={handleAddPoints}
            customerName={userProfile.name}
          />
        );
      case 'grocery':
        return (
          <GroceryDashboard
            onBack={() => setCurrentService('home')}
            cart={cart}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            onUpdateCartQty={handleUpdateCartQty}
            onClearCart={handleClearCart}
            onAddPoints={handleAddPoints}
            onAddGroceryOrder={(items, total, address) => {
              const newOrd = {
                id: `GRO-${Date.now().toString().slice(-6)}`,
                itemsCount: items.length,
                total,
                address,
                date: new Date().toLocaleDateString()
              };
              setGroceryOrders(prev => [newOrd, ...prev]);
            }}
          />
        );
      case 'hotel':
        return (
          <HotelDashboard
            onBack={() => setCurrentService('home')}
            onAddHotelBooking={(bk) => setHotelBookings(prev => [bk, ...prev])}
            onAddPoints={handleAddPoints}
            customerName={userProfile.name}
            customerEmail={userProfile.email}
          />
        );
      case 'medico':
        return (
          <MedicoDashboard
            onBack={() => setCurrentService('home')}
            cart={cart}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            onUpdateCartQty={handleUpdateCartQty}
            onClearCart={handleClearCart}
            onAddPoints={handleAddPoints}
          />
        );
      default:
        // By default check if user has custom states. Sub-screens for loyalty/orders are routed
        // via state triggers.
        return (
          <HomePortal
            setService={setCurrentService}
            onOpenLoyalty={() => setCurrentService('loyalty' as ServiceType)}
            onOpenConcierge={() => setShowConciergeChat(true)}
          />
        );
    }
  };

  // Specific portal overrides inside App routing (Loyalty, Orders)
  const isSpecialView = currentService === 'loyalty' || currentService === 'orders';

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className={`min-h-screen flex flex-col font-sans select-none transition-colors duration-300 ${
      currentService === 'barber' ? 'bg-neutral-950 text-white' : 'bg-[#fdf7ff] text-stone-800'
    }`} id="oneforall-app-root">
      
      {/* 1. Global Interactive Navigation Header */}
      <Header
        currentService={currentService}
        setService={(srv) => {
          if (srv === 'orders') {
            setCurrentService('orders' as ServiceType);
          } else {
            setCurrentService(srv);
          }
        }}
        cart={cart}
        toggleCart={() => setShowCartDrawer(!showCartDrawer)}
        ordersCount={barberBookings.length + hotelBookings.length + groceryOrders.length}
        points={points}
        location={location}
        setLocation={setLocation}
        onOpenNotifications={() => setShowNotifications(!showNotifications)}
        onOpenProfile={() => setShowProfileModal(true)}
      />

      {/* 2. Notifications Popover dropdown overlay */}
      {showNotifications && (
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="absolute right-4 top-1 w-80 bg-white border border-stone-200 rounded-xl shadow-xl p-4 z-50 space-y-3 animate-fade-in text-stone-800">
            <div className="flex items-center justify-between pb-2 border-b border-stone-100">
              <span className="text-[10px] uppercase font-black tracking-wider text-stone-400 flex items-center gap-1">
                <Bell className="w-3.5 h-3.5 text-purple-700" />
                Live Feed
              </span>
              <button 
                onClick={() => setShowNotifications(false)}
                className="text-stone-400 hover:text-stone-900 text-xs"
              >
                Close
              </button>
            </div>
            
            <div className="space-y-3 max-h-60 overflow-y-auto">
              <div className="text-[11px] p-2 bg-purple-50 rounded-lg border border-purple-100 space-y-0.5">
                <h5 className="font-extrabold text-purple-950 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-500 fill-current" />
                  Double Points Event
                </h5>
                <p className="text-purple-800">Earn 2x Points on all rustic sourdoughs and bakery carts this week!</p>
              </div>

              {barberBookings.length > 0 && (
                <div className="text-[11px] p-2 bg-stone-50 rounded-lg border border-stone-200 space-y-0.5">
                  <h5 className="font-bold text-stone-900 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-amber-500" />
                    Appointment Reminder
                  </h5>
                  <p className="text-stone-600">Your hair ritual with {barberBookings[0].barberName} is set for {barberBookings[0].timeSlot}.</p>
                </div>
              )}

              <div className="text-[11px] p-2 bg-stone-50 rounded-lg border border-stone-150 space-y-0.5">
                <h5 className="font-bold text-stone-800">Friday Flash Sale Alert</h5>
                <p className="text-stone-500">Deals release soon! Set your timers for 4:00 PM today.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. Core Workspace View rendering */}
      <div className="flex-1">
        {isSpecialView ? (
          currentService === 'loyalty' ? (
            <LoyaltyPortal
              onBack={() => setCurrentService('home')}
              points={points}
              onDeductPoints={handleDeductPoints}
              onAddClaimedReward={(vch) => setClaimedRewards(prev => [vch, ...prev])}
              claimedRewards={claimedRewards}
            />
          ) : (
            <OrdersManager
              onBack={() => setCurrentService('home')}
              barberBookings={barberBookings}
              hotelBookings={hotelBookings}
              groceryOrders={groceryOrders}
              claimedRewards={claimedRewards}
              onCancelBarberBooking={handleCancelBarberBooking}
              onCancelHotelBooking={handleCancelHotelBooking}
              onRefundPoints={handleAddPoints}
            />
          )
        ) : (
          renderActiveView()
        )}
      </div>

      {/* 4. Global Sliding Shopping Cart Drawer (Right Side overlay) */}
      {showCartDrawer && (
        <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-container">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity" onClick={() => setShowCartDrawer(false)} />
          
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white text-stone-800 shadow-2xl flex flex-col h-full animate-fade-in">
              
              {/* Drawer Header */}
              <div className="p-5 border-b border-stone-150 bg-stone-50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-purple-700" />
                  <h3 className="text-sm font-black uppercase tracking-wider text-stone-900">Global Shopping Cart</h3>
                </div>
                <button 
                  onClick={() => setShowCartDrawer(false)}
                  className="p-1 text-stone-400 hover:text-stone-900 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Success Feedback state */}
              {checkoutSuccess ? (
                <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center border border-emerald-200">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold text-stone-950">Purchase Dispatched!</h4>
                    <p className="text-xs text-stone-500 mt-1 max-w-[250px] mx-auto leading-relaxed">
                      Your wellness and pantry items are en route. Loyalty points have been credited!
                    </p>
                  </div>
                </div>
              ) : cart.length === 0 ? (
                /* Empty items state */
                <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
                  <ShoppingCart className="w-12 h-12 text-stone-300 mx-auto" />
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-stone-800">Your Basket is Empty</h4>
                    <p className="text-[10px] text-stone-400 leading-relaxed max-w-[200px] mx-auto">
                      Add fresh artisan sourdough breads or pharma-grade electrolytes to trigger delivery.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setShowCartDrawer(false);
                      setCurrentService('grocery');
                    }}
                    className="px-5 py-2 bg-purple-950 text-white rounded-lg text-xs font-bold hover:bg-purple-900 cursor-pointer"
                  >
                    Shop Groceries Now
                  </button>
                </div>
              ) : (
                /* Filled Basket state with summary checkout form */
                <div className="flex-1 overflow-y-auto p-5 space-y-6">
                  
                  {/* Cart Items list */}
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-3 text-xs pb-3 border-b border-stone-100 last:border-0 last:pb-0">
                        <div className="flex items-center gap-3 truncate">
                          <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover shrink-0" referrerPolicy="no-referrer" />
                          <div className="truncate">
                            <h5 className="font-extrabold text-stone-900 text-[11px] truncate leading-tight">{item.name}</h5>
                            <span className="text-[10px] text-stone-400 block font-semibold uppercase mt-0.5">{item.category}</span>
                            <span className="text-[10px] text-stone-500 font-bold font-mono">
                              ${item.price.toFixed(2)} &times; {item.quantity}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1.5 bg-stone-50 p-0.5 rounded border border-stone-200">
                            <button 
                              onClick={() => handleUpdateCartQty(item.id, -1)}
                              className="w-5 h-5 rounded hover:bg-stone-200 text-stone-600 flex items-center justify-center text-[10px] font-bold cursor-pointer"
                            >
                              -
                            </button>
                            <span className="text-[10px] font-black px-1 font-mono text-stone-800">{item.quantity}</span>
                            <button 
                              onClick={() => handleUpdateCartQty(item.id, 1)}
                              className="w-5 h-5 rounded hover:bg-stone-200 text-stone-600 flex items-center justify-center text-[10px] font-bold cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                          
                          <button 
                            onClick={() => handleRemoveFromCart(item.id)}
                            className="p-1 text-stone-300 hover:text-red-500 cursor-pointer transition-colors"
                            title="Delete Item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Cart Drawer Checkout form widget */}
                  <form onSubmit={handleCartDrawerCheckout} className="space-y-4 pt-5 border-t border-stone-200">
                    <h4 className="text-[10px] uppercase font-black text-stone-400 tracking-wider">Checkout & Logistics</h4>
                    
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase font-bold text-stone-500 block">Delivery Address</label>
                      <input
                        type="text"
                        required
                        value={cartDeliveryAddress}
                        onChange={(e) => setCartDeliveryAddress(e.target.value)}
                        placeholder="Address, Unit, Suite"
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-xs outline-none focus:bg-white focus:border-purple-500 transition-all font-semibold text-stone-800"
                      />
                    </div>

                    {/* Calculation values */}
                    <div className="bg-stone-50 rounded-xl p-3 border border-stone-150 text-[11px] space-y-1.5 font-semibold text-stone-600">
                      <div className="flex justify-between">
                        <span>Items Subtotal</span>
                        <span className="font-mono text-stone-900">${cartSubtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>White-Glove Shipping Fee</span>
                        <span className="font-mono text-stone-900">$4.99</span>
                      </div>
                      <div className="border-t border-stone-200 pt-1.5 flex justify-between font-bold text-stone-900 text-xs">
                        <span>Total Payment</span>
                        <span className="font-mono text-purple-700 text-sm">${(cartSubtotal + 4.99).toFixed(2)}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-purple-950 hover:bg-purple-900 text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                    >
                      <span>Secure Checkout & Ship</span>
                    </button>
                  </form>

                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* 5. Profile & Settings Modal Popover Overlay */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-stone-200 p-6 max-w-sm w-full space-y-5 shadow-2xl animate-fade-in text-stone-800 text-left">
            <div className="flex justify-between items-start">
              <h3 className="text-sm font-black uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                <Settings className="w-4.5 h-4.5 text-purple-700" />
                <span>Account Workspace</span>
              </h3>
              <button 
                onClick={() => setShowProfileModal(false)}
                className="p-1 rounded-full hover:bg-stone-100 text-stone-400 cursor-pointer text-sm"
              >
                &times;
              </button>
            </div>

            {/* Profile Brief card layout */}
            <div className="flex items-center gap-3.5 bg-stone-50 p-4 rounded-xl border border-stone-150">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-purple-600 shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120s" 
                  alt={`${userProfile.name} Profile`} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="font-extrabold text-xs text-stone-950 leading-tight">{userProfile.name}</h4>
                <p className="text-[10px] text-stone-400 font-semibold mt-0.5">{userProfile.email}</p>
                <span className="inline-block mt-1 text-[9px] bg-amber-50 border border-amber-200 px-2 py-0.5 text-amber-700 font-extrabold rounded-full">
                  Elite Gold Status
                </span>
              </div>
            </div>

            {/* Loyalty points panel info */}
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-stone-50 rounded-xl p-3 border border-stone-150">
                <span className="text-[9px] uppercase font-bold text-stone-400 block">Balance</span>
                <span className="text-sm font-black font-mono text-purple-700">{points} pts</span>
              </div>
              <div className="bg-stone-50 rounded-xl p-3 border border-stone-150">
                <span className="text-[9px] uppercase font-bold text-stone-400 block">Default City</span>
                <span className="text-xs font-bold text-stone-700 block truncate">{location.split(',')[0]}</span>
              </div>
            </div>

            {/* Debug reset & developer triggers */}
            <div className="space-y-2 pt-2 border-t border-stone-100">
              <button
                onClick={() => {
                  setShowProfileModal(false);
                  setCurrentService('orders' as ServiceType);
                }}
                className="w-full py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold rounded-lg transition-colors cursor-pointer text-center block"
              >
                Open Order Cabinet
              </button>

              <button
                onClick={() => {
                  setIsLoggedIn(false);
                  localStorage.removeItem('ofa_is_logged_in');
                  setShowProfileModal(false);
                }}
                className="w-full py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5 text-[#f4d03f]" />
                <span>Sign Out Account</span>
              </button>
              
              <button
                onClick={handleResetApp}
                className="w-full py-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200/40 text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1"
              >
                <Trash className="w-3.5 h-3.5" />
                <span>Reset Local Simulation Data</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Active Routed Screen Page Frame */}
      <div className="flex-1">
        {renderActiveView()}
      </div>

      {/* 7. Permanent Floating Concierge Launcher Icon (bottom right) */}
      <div className="fixed bottom-6 right-6 z-40">
        {!showConciergeChat && (
          <button
            onClick={() => setShowConciergeChat(true)}
            className="p-4 bg-purple-950 text-white rounded-full shadow-2xl hover:bg-purple-900 active:scale-95 hover:shadow-purple-200/50 hover:shadow-xl transition-all border border-purple-800 cursor-pointer flex items-center gap-2 group"
            title="Open Lifestyle Concierge Chat"
            id="chat-trigger-button"
          >
            <div className="relative">
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-purple-950 animate-pulse" />
              <Headphones className="w-5 h-5 text-amber-400" />
            </div>
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 text-xs font-bold whitespace-nowrap">
              Elite Concierge
            </span>
          </button>
        )}
      </div>

      {/* 8. Interactive Chat Dialog popup window */}
      <ConciergeChat
        isOpen={showConciergeChat}
        onClose={() => setShowConciergeChat(false)}
        points={points}
        currentService={currentService}
      />

      {/* 9. Global Corporate Brand Footer */}
      <Footer currentService={currentService} setService={setCurrentService} />

    </div>
  );
}
