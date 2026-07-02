import React, { useState } from 'react';
import { ShoppingBag, ChevronRight, ArrowLeft, Star, Plus, Minus, Trash2, ShoppingCart, CheckCircle, MapPin, Truck } from 'lucide-react';
import { GROCERY_PRODUCTS } from '../data';
import { CartItem, Product } from '../types';

interface GroceryDashboardProps {
  onBack: () => void;
  cart: CartItem[];
  onAddToCart: (prod: Product) => void;
  onRemoveFromCart: (prodId: string) => void;
  onUpdateCartQty: (prodId: string, delta: number) => void;
  onClearCart: () => void;
  onAddPoints: (pts: number) => void;
  onAddGroceryOrder: (items: CartItem[], total: number, address: string) => void;
}

export default function GroceryDashboard({
  onBack,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onUpdateCartQty,
  onClearCart,
  onAddPoints,
  onAddGroceryOrder,
}: GroceryDashboardProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [deliveryAddress, setDeliveryAddress] = useState('1045 Laurel Way, Beverly Hills, CA');
  const [deliveryInstruction, setDeliveryInstruction] = useState('Leave on the front porch table, please.');
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState(false);
  const [lastOrderId, setLastOrderId] = useState('');

  const categories = ['All', 'Produce', 'Bakery', 'Beverages', 'Deli', 'Pantry'];

  const filteredProducts = selectedCategory === 'All'
    ? GROCERY_PRODUCTS
    : GROCERY_PRODUCTS.filter(p => p.category === selectedCategory);

  const groceryCart = cart.filter(item => item.category === 'grocery');
  const cartSubtotal = groceryCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = cartSubtotal > 30 ? 0 : 4.99;
  const totalAmount = cartSubtotal + deliveryFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (groceryCart.length === 0 || !deliveryAddress.trim()) return;

    const orderId = `GRO-${Math.floor(100000 + Math.random() * 900000)}`;
    
    onAddGroceryOrder(groceryCart, totalAmount, deliveryAddress);
    onAddPoints(Math.floor(cartSubtotal * 2)); // 2 points per dollar spent!
    setLastOrderId(orderId);
    onClearCart();
    setShowCheckoutSuccess(true);
  };

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen py-8 animate-fade-in" id="grocery-dashboard">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Controls */}
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-bold text-stone-500 hover:text-emerald-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portal</span>
          </button>
          
          <span className="text-[10px] uppercase bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full font-bold">
            Fresh Grocery Express
          </span>
        </div>

        {/* Hero Section */}
        <div className="relative rounded-2xl overflow-hidden mb-12 border border-slate-200 h-[220px] sm:h-[280px]">
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200" 
            alt="Fresh Groceries" 
            className="w-full h-full object-cover brightness-[0.7]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-end max-w-xl bg-gradient-to-t from-slate-900/90 via-slate-950/30 to-transparent text-white">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
              Artisan Grocer & Pantry
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Dispatched within minutes, delivered in under 45 minutes. Pure farm-to-table sourdough breads, wild clover raw honeys, and organic cold-pressed wellness elixirs.
            </p>
          </div>
        </div>

        {showCheckoutSuccess ? (
          /* SUCCESS STATE PANEL */
          <div className="bg-white border border-slate-200 rounded-2xl p-8 max-w-2xl mx-auto text-center space-y-6 animate-fade-in shadow-xl">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
              <CheckCircle className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-950 mb-2">Order Dispatched to Courier!</h2>
              <p className="text-xs text-slate-500">
                Your luxury basket is being assembled by our artisan curators. Estimated delivery is 35-45 minutes.
              </p>
            </div>

            {/* Simulated Logistics Tracker Receipt */}
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 text-left max-w-md mx-auto space-y-4">
              <div className="flex justify-between border-b border-slate-200 pb-3 items-center">
                <div>
                  <span className="text-[9px] text-slate-400 uppercase tracking-wider font-bold">Delivery Ref</span>
                  <p className="font-mono text-sm font-bold text-slate-900">{lastOrderId}</p>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5" />
                  <span>En Route</span>
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase font-bold">Destination Address</span>
                  <p className="font-semibold text-slate-800 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>{deliveryAddress}</span>
                  </p>
                </div>
                {deliveryInstruction && (
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase font-bold">Instructions</span>
                    <p className="text-slate-600 italic">"{deliveryInstruction}"</p>
                  </div>
                )}
              </div>

              <div className="border-t border-slate-200 pt-3 flex items-center justify-between text-xs font-bold text-slate-800">
                <span>Earned Loyalty Reward</span>
                <span className="text-emerald-600">+{Math.floor(totalAmount * 2)} Points</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
              <button
                onClick={() => setShowCheckoutSuccess(false)}
                className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Shop More Groceries
              </button>
              <button
                onClick={onBack}
                className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Return to Portal
              </button>
            </div>
          </div>
        ) : (
          /* CORE GROCERY SHELF LAYOUT */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Product Grid */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Category selector row */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                      selectedCategory === cat
                        ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Product cards grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((prod) => {
                  const cartItem = groceryCart.find(item => item.id === prod.id);
                  
                  return (
                    <div 
                      key={prod.id} 
                      className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
                    >
                      <div className="h-40 overflow-hidden relative bg-slate-100">
                        <img 
                          src={prod.image} 
                          alt={prod.name} 
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-2.5 left-2.5 bg-slate-900/75 backdrop-blur-md text-white text-[9px] uppercase font-bold px-2 py-0.5 rounded-full">
                          {prod.category}
                        </span>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] text-slate-400 font-bold">{prod.unit}</span>
                            <div className="flex items-center gap-0.5 text-xs text-amber-500 font-bold">
                              <Star className="w-3 h-3 fill-current" />
                              <span>{prod.rating}</span>
                            </div>
                          </div>
                          
                          <h4 className="font-extrabold text-xs text-slate-900 mb-1.5 min-h-[32px] line-clamp-2">
                            {prod.name}
                          </h4>
                          
                          <p className="text-[10px] text-slate-500 leading-relaxed mb-4 line-clamp-2">
                            {prod.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-auto">
                          <span className="text-sm font-extrabold text-slate-900 font-mono">
                            ${prod.price.toFixed(2)}
                          </span>

                          {cartItem ? (
                            <div className="flex items-center gap-2 bg-emerald-50 rounded-lg p-1 border border-emerald-200/50">
                              <button
                                onClick={() => onUpdateCartQty(prod.id, -1)}
                                className="w-6 h-6 rounded-md bg-white hover:bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-bold cursor-pointer transition-all border border-slate-200"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-black text-emerald-800 px-1 font-mono">{cartItem.quantity}</span>
                              <button
                                onClick={() => onUpdateCartQty(prod.id, 1)}
                                className="w-6 h-6 rounded-md bg-white hover:bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-bold cursor-pointer transition-all border border-slate-200"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => onAddToCart(prod)}
                              className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Right Column: Checkout Basket */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-slate-150">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <ShoppingBag className="w-4 h-4 text-emerald-500" />
                    <span>Grocery Basket</span>
                  </h3>
                  <span className="text-[10px] bg-slate-100 text-slate-600 font-black px-2 py-0.5 rounded-full font-mono">
                    {groceryCart.length} item(s)
                  </span>
                </div>

                {groceryCart.length === 0 ? (
                  <div className="py-12 text-center space-y-3">
                    <ShoppingCart className="w-10 h-10 text-slate-300 mx-auto" />
                    <p className="text-xs text-slate-400 font-semibold max-w-[200px] mx-auto leading-relaxed">
                      Your premium basket is empty. Browse organic produce and bakery above to begin!
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Items List */}
                    <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                      {groceryCart.map((item) => (
                        <div key={item.id} className="flex items-center justify-between gap-3 text-xs pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                          <div className="flex items-center gap-2.5 truncate">
                            <img 
                              src={item.image} 
                              alt={item.name} 
                              className="w-10 h-10 rounded-lg object-cover shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div className="truncate">
                              <h5 className="font-extrabold text-slate-800 text-[11px] truncate leading-tight">{item.name}</h5>
                              <span className="text-[10px] text-slate-400 font-bold font-mono">
                                ${item.price.toFixed(2)} &times; {item.quantity}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => onRemoveFromCart(item.id)}
                              className="p-1 text-slate-300 hover:text-red-500 transition-colors cursor-pointer"
                              title="Delete Item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-bold text-slate-900 font-mono text-[11px]">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Checkout delivery info */}
                    <form onSubmit={handleCheckout} className="space-y-4 pt-4 border-t border-slate-150">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-black text-slate-400 block">
                          Delivery Destination Address
                        </label>
                        <input
                          type="text"
                          required
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="Address, Unit, Suite"
                          className="w-full bg-slate-50 border border-slate-250 rounded-lg px-3 py-2 text-xs outline-none focus:bg-white focus:border-emerald-500 transition-all font-semibold text-slate-800"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-black text-slate-400 block">
                          Special Instructions for Courier
                        </label>
                        <input
                          type="text"
                          value={deliveryInstruction}
                          onChange={(e) => setDeliveryInstruction(e.target.value)}
                          placeholder="e.g. Leave at front concierge desk"
                          className="w-full bg-slate-50 border border-slate-250 rounded-lg px-3 py-2 text-xs outline-none focus:bg-white focus:border-emerald-500 transition-all text-slate-600"
                        />
                      </div>

                      {/* Calculations receipt card */}
                      <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-200 text-[11px] space-y-1.5 font-semibold text-slate-600">
                        <div className="flex justify-between">
                          <span>Items Subtotal</span>
                          <span className="font-mono">${cartSubtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Luxury White-Glove Shipping</span>
                          <span className="font-mono">
                            {deliveryFee === 0 ? <span className="text-emerald-600 font-bold">FREE</span> : `$${deliveryFee.toFixed(2)}`}
                          </span>
                        </div>
                        {deliveryFee > 0 && (
                          <p className="text-[9px] text-slate-400 italic font-medium">Add ${(30 - cartSubtotal).toFixed(2)} more for complimentary shipping.</p>
                        )}
                        <div className="border-t border-slate-200 pt-1.5 flex justify-between font-bold text-slate-900 text-xs">
                          <span>Total Payment</span>
                          <span className="font-mono text-emerald-600 text-sm">${totalAmount.toFixed(2)}</span>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3 px-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                      >
                        <span>Dispatch Courier Delivery</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </form>
                  </>
                )}
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
