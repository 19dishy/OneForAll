import React, { useState } from 'react';
import { Upload, FileText, Check, Plus, Minus, ArrowLeft, Star, Heart, Activity, Droplet, Clock, ShoppingCart } from 'lucide-react';
import { MEDICO_PRODUCTS } from '../data';
import { CartItem, Product } from '../types';

interface MedicoDashboardProps {
  onBack: () => void;
  cart: CartItem[];
  onAddToCart: (prod: Product) => void;
  onRemoveFromCart: (prodId: string) => void;
  onUpdateCartQty: (prodId: string, delta: number) => void;
  onClearCart: () => void;
  onAddPoints: (pts: number) => void;
}

export default function MedicoDashboard({
  onBack,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onUpdateCartQty,
  onClearCart,
  onAddPoints,
}: MedicoDashboardProps) {
  // Prescription upload state
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{ name: string; size: string } | null>(null);
  const [fileAnalysis, setFileAnalysis] = useState<'idle' | 'analyzing' | 'approved'>('idle');

  // Intake tracker state
  const [waterOunces, setWaterOunces] = useState(48);
  const [medsTaken, setMedsTaken] = useState<Record<string, boolean>>({
    'Ashwagandha (AM)': true,
    'Multi-Vitamin (AM)': false,
    'Electrolytes (PM)': false,
  });

  const medicCart = cart.filter(item => item.category === 'medico');

  // Drag and drop events
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    const sizeStr = (file.size / (1024 * 1024)).toFixed(2) + " MB";
    setUploadedFile({ name: file.name, size: sizeStr });
    setFileAnalysis('analyzing');

    setTimeout(() => {
      setFileAnalysis('approved');
      onAddPoints(50); // bonus loyalty points for secure Rx upload
    }, 1800);
  };

  const toggleMed = (med: string) => {
    setMedsTaken(prev => ({
      ...prev,
      [med]: !prev[med],
    }));
  };

  const incrementWater = () => {
    setWaterOunces(prev => Math.min(120, prev + 8));
  };

  const decrementWater = () => {
    setWaterOunces(prev => Math.max(0, prev - 8));
  };

  return (
    <div className="bg-[#f4faf7] text-stone-800 min-h-screen py-8 animate-fade-in" id="medico-dashboard">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Controls */}
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-bold text-stone-500 hover:text-blue-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portal</span>
          </button>
          
          <span className="text-[10px] uppercase bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-full font-bold">
            Medico & Wellness Hub
          </span>
        </div>

        {/* Hero Banner */}
        <div className="relative rounded-2xl overflow-hidden mb-12 border border-blue-100 h-[200px] sm:h-[260px]">
          <img 
            src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=1200" 
            alt="Medico Wellness" 
            className="w-full h-full object-cover brightness-[0.7]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-end max-w-xl bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent text-white">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2 flex items-center gap-2">
              <Activity className="w-7 h-7 text-blue-400" />
              <span>Wellness & Bio-Aesthetics</span>
            </h1>
            <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
              Upload prescription files for secure verification or purchase pure pharmaceutical vitamins, biological adaptogens, and cooling chest balms.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Product shelf and Uploader */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Interactive Prescription Dropszone */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div>
                <h3 className="text-sm font-black text-stone-900 uppercase tracking-wide">
                  Prescription Upload Portal
                </h3>
                <p className="text-[11px] text-stone-400 mt-1 leading-normal">
                  Secure HIPAA-compliant drag-and-drop to submit prescriptions for direct compounding and fast shipping.
                </p>
              </div>

              <div 
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-6 text-center transition-all relative ${
                  dragActive 
                    ? 'border-blue-500 bg-blue-50/50' 
                    : uploadedFile 
                      ? 'border-emerald-500 bg-emerald-50/20' 
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100/50'
                }`}
              >
                <input 
                  type="file"
                  id="rx-upload"
                  accept=".pdf,.png,.jpg,.jpeg"
                  className="hidden"
                  onChange={handleFileChange}
                />

                {uploadedFile ? (
                  <div className="space-y-3 animate-fade-in">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                      {fileAnalysis === 'approved' ? (
                        <Check className="w-6 h-6" />
                      ) : (
                        <FileText className="w-6 h-6 animate-pulse" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-stone-800">{uploadedFile.name}</p>
                      <span className="text-[10px] text-stone-400 font-mono">{uploadedFile.size}</span>
                    </div>

                    {fileAnalysis === 'analyzing' && (
                      <div className="max-w-xs mx-auto space-y-2">
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 animate-infinite-loading w-[60%] rounded-full animate-[loading_1.5s_infinite_linear]" />
                        </div>
                        <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider animate-pulse block">
                          Analysing biological credentials...
                        </span>
                      </div>
                    )}

                    {fileAnalysis === 'approved' && (
                      <div className="bg-emerald-50 text-emerald-800 text-[11px] p-2 rounded-lg border border-emerald-200 inline-block font-semibold">
                        Medical License Confirmed. Prescriptions matched perfectly! (+50 points)
                      </div>
                    )}
                  </div>
                ) : (
                  <label htmlFor="rx-upload" className="cursor-pointer space-y-3 block">
                    <Upload className="w-10 h-10 text-slate-300 mx-auto" />
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-stone-700">
                        Drag and drop your Rx file, or <span className="text-blue-500 hover:underline">browse files</span>
                      </p>
                      <span className="text-[10px] text-stone-400 block">Supports PDF, PNG, JPG files up to 10MB</span>
                    </div>
                  </label>
                )}
              </div>
            </div>

            {/* Premium Supplement Boutique */}
            <div className="space-y-6">
              <h3 className="text-sm font-black text-stone-900 uppercase tracking-wide">
                Premium Supplement Boutique
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {MEDICO_PRODUCTS.map((prod) => {
                  const cartItem = medicCart.find(item => item.id === prod.id);

                  return (
                    <div 
                      key={prod.id}
                      className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
                    >
                      <div className="h-40 overflow-hidden relative bg-slate-100">
                        <img 
                          src={prod.image} 
                          alt={prod.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-2.5 left-2.5 bg-blue-600 text-white text-[9px] uppercase font-black px-2.5 py-0.5 rounded-full">
                          {prod.category}
                        </span>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-1 text-[10px]">
                            <span className="text-stone-400 font-bold">{prod.unit}</span>
                            <div className="flex items-center gap-0.5 text-amber-500 font-bold">
                              <Star className="w-3 h-3 fill-current" />
                              <span>{prod.rating}</span>
                            </div>
                          </div>

                          <h4 className="font-extrabold text-xs text-stone-900 mb-1">{prod.name}</h4>
                          <p className="text-[10px] text-stone-500 leading-relaxed mb-4 line-clamp-2">{prod.description}</p>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-auto">
                          <span className="text-sm font-black font-mono text-stone-900">${prod.price.toFixed(2)}</span>

                          {cartItem ? (
                            <div className="flex items-center gap-2 bg-blue-50 rounded-lg p-1 border border-blue-200/50">
                              <button
                                onClick={() => onUpdateCartQty(prod.id, -1)}
                                className="w-6 h-6 rounded bg-white hover:bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-bold border border-slate-200 cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-black text-blue-800 px-1 font-mono">{cartItem.quantity}</span>
                              <button
                                onClick={() => onUpdateCartQty(prod.id, 1)}
                                className="w-6 h-6 rounded bg-white hover:bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-bold border border-slate-200 cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => onAddToCart(prod)}
                              className="px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add to Basket</span>
                            </button>
                          )}
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Intake Trackers */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Daily Bio-Intake tracker */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-6">
              <div className="pb-3 border-b border-stone-150">
                <h3 className="text-xs font-black uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-blue-500" />
                  <span>Daily Bio-Metrics Tracker</span>
                </h3>
              </div>

              {/* Water Intake Section */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Droplet className="w-5 h-5 text-blue-500" />
                    <div>
                      <h4 className="text-xs font-bold text-stone-900">Cellular Hydration</h4>
                      <p className="text-[9px] text-stone-400">Target goal: 100 oz / day</p>
                    </div>
                  </div>
                  <span className="text-sm font-black font-mono text-blue-600">{waterOunces} oz</span>
                </div>

                {/* Progress bar */}
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200/40">
                  <div 
                    className="h-full bg-blue-500 transition-all duration-500 rounded-full"
                    style={{ width: `${(waterOunces / 100) * 100}%` }}
                  />
                </div>

                <div className="flex items-center gap-2 justify-end">
                  <button
                    onClick={decrementWater}
                    className="px-2.5 py-1 bg-stone-50 hover:bg-stone-100 rounded-lg text-[10px] font-bold text-stone-600 border border-stone-250 cursor-pointer"
                  >
                    - 8 oz
                  </button>
                  <button
                    onClick={incrementWater}
                    className="px-2.5 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-[10px] font-bold cursor-pointer"
                  >
                    + 8 oz
                  </button>
                </div>
              </div>

              {/* Supplements Taken log */}
              <div className="space-y-3 pt-3 border-t border-stone-100">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-emerald-500" />
                  <div>
                    <h4 className="text-xs font-bold text-stone-900">Supplement Reminders</h4>
                    <p className="text-[9px] text-stone-400">Mark completed doses below</p>
                  </div>
                </div>

                <div className="space-y-2">
                  {Object.entries(medsTaken).map(([med, isChecked]) => (
                    <button
                      key={med}
                      onClick={() => toggleMed(med)}
                      className="w-full text-left p-2.5 bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded-lg flex items-center justify-between text-xs font-semibold cursor-pointer transition-colors"
                    >
                      <span className={isChecked ? 'line-through text-stone-400 font-medium' : 'text-stone-700'}>
                        {med}
                      </span>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                        isChecked 
                          ? 'bg-emerald-500 border-emerald-500 text-white' 
                          : 'border-stone-300 bg-white'
                      }`}>
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
