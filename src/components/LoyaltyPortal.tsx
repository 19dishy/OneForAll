import React, { useState } from 'react';
import { Sparkles, Trophy, Check, ArrowLeft, ArrowRight, ShieldCheck, Ticket, RefreshCw } from 'lucide-react';
import { LOYALTY_OFFERS, LoyaltyOffer } from '../data';
import { ClaimedReward } from '../types';

interface LoyaltyPortalProps {
  onBack: () => void;
  points: number;
  onDeductPoints: (pts: number) => boolean;
  onAddClaimedReward: (reward: ClaimedReward) => void;
  claimedRewards: ClaimedReward[];
}

export default function LoyaltyPortal({
  onBack,
  points,
  onDeductPoints,
  onAddClaimedReward,
  claimedRewards,
}: LoyaltyPortalProps) {
  const [successClaim, setSuccessClaim] = useState<ClaimedReward | null>(null);

  // Determine loyalty tier
  const getTierDetails = (pts: number) => {
    if (pts >= 1500) {
      return {
        name: 'VIP Black Member',
        color: 'from-neutral-900 to-stone-900 border-amber-500 text-amber-400',
        pointsNeeded: 0,
        nextTier: 'Absolute Peak',
        progress: 100,
      };
    } else if (pts >= 800) {
      return {
        name: 'Elite Gold Member',
        color: 'from-amber-600 to-amber-500 border-amber-300 text-stone-950',
        pointsNeeded: 1500 - pts,
        nextTier: 'VIP Black Member (1500 pts)',
        progress: ((pts - 800) / 700) * 100,
      };
    } else if (pts >= 300) {
      return {
        name: 'Prestige Silver Member',
        color: 'from-slate-400 to-slate-500 border-slate-300 text-white',
        pointsNeeded: 800 - pts,
        nextTier: 'Elite Gold Member (800 pts)',
        progress: ((pts - 300) / 500) * 100,
      };
    } else {
      return {
        name: 'Founding Bronze Member',
        color: 'from-orange-600 to-orange-700 border-orange-500 text-white',
        pointsNeeded: 300 - pts,
        nextTier: 'Prestige Silver Member (300 pts)',
        progress: (pts / 300) * 100,
      };
    }
  };

  const tier = getTierDetails(points);

  const handleClaim = (offer: LoyaltyOffer) => {
    if (points < offer.pointsCost) return;

    const voucherCode = `VCH-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newClaim: ClaimedReward = {
      id: `CLM-${Date.now()}`,
      title: offer.title,
      description: offer.description,
      pointsCost: offer.pointsCost,
      code: voucherCode,
      claimedAt: new Date().toLocaleDateString(),
      isUsed: false,
    };

    const success = onDeductPoints(offer.pointsCost);
    if (success) {
      onAddClaimedReward(newClaim);
      setSuccessClaim(newClaim);
    }
  };

  return (
    <div className="bg-[#fdf7ff] text-stone-800 min-h-screen py-8 animate-fade-in" id="loyalty-portal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Navigation Header */}
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-bold text-stone-500 hover:text-purple-700 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portal</span>
          </button>
          
          <span className="text-[10px] uppercase bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-full font-bold">
            Elite Member Rewards
          </span>
        </div>

        {/* Member Card & Tier Progress */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Digital VIP Membership Card */}
          <div className="md:col-span-5">
            <div className={`bg-gradient-to-br ${tier.color} rounded-2xl p-6 shadow-xl border relative overflow-hidden flex flex-col justify-between h-56`}>
              <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-extrabold opacity-60">ONEFORALL ELITE</span>
                  <h3 className="text-lg font-black mt-1 leading-none">{tier.name}</h3>
                </div>
                <Sparkles className="w-6 h-6 text-amber-400" />
              </div>

              <div className="font-mono text-xs opacity-75 font-semibold">
                ID: OFA-8829-1002
              </div>

              <div className="flex justify-between items-end border-t border-white/10 pt-4 mt-auto">
                <div>
                  <span className="text-[9px] uppercase tracking-wider opacity-60 font-bold block">Accrued Balance</span>
                  <p className="text-xl font-black font-mono leading-none">{points} Points</p>
                </div>
                <div className="text-right">
                  <span className="text-[9px] uppercase tracking-wider opacity-60 font-bold block">Status</span>
                  <p className="text-xs font-bold flex items-center gap-1 bg-white/15 px-2 py-0.5 rounded-full">
                    <Trophy className="w-3.5 h-3.5 text-amber-400" />
                    Active
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tier Milestones & Progress Tracker */}
          <div className="md:col-span-7 bg-white border border-stone-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <h4 className="text-sm font-black text-stone-900 uppercase tracking-wide">Membership Progression</h4>
              <p className="text-[11px] text-stone-500 leading-normal">
                Unlock higher rewards as you earn points from hair treatments, luxury bookings, and cold-pressed juice shipments! Your current balance places you in the <strong className="text-purple-700">{tier.name}</strong>.
              </p>
            </div>

            <div className="space-y-2 py-4">
              <div className="flex justify-between text-xs font-bold text-stone-600">
                <span>{tier.name} Progress</span>
                <span className="font-mono">{Math.floor(tier.progress)}%</span>
              </div>
              
              {/* Progress bar */}
              <div className="h-3 w-full bg-stone-100 rounded-full overflow-hidden border border-stone-200/40">
                <div 
                  className="h-full bg-gradient-to-r from-purple-600 to-amber-500 rounded-full transition-all duration-500"
                  style={{ width: `${tier.progress}%` }}
                />
              </div>

              {tier.pointsNeeded > 0 ? (
                <p className="text-[10px] text-stone-400 font-bold flex items-center gap-1 pt-1">
                  <RefreshCw className="w-3.5 h-3.5 text-purple-600 animate-spin" style={{ animationDuration: '6s' }} />
                  <span>Only <strong className="text-stone-700">{tier.pointsNeeded} more points</strong> needed to reach {tier.nextTier}!</span>
                </p>
              ) : (
                <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-1 pt-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>You have achieved the ultimate membership status tier! All benefits unlocked.</span>
                </p>
              )}
            </div>

            <div className="grid grid-cols-4 gap-2 text-center text-[9px] font-extrabold text-stone-400 pt-3 border-t border-stone-100">
              <div className="text-orange-700">Bronze (0)</div>
              <div className={points >= 300 ? 'text-slate-600' : ''}>Silver (300)</div>
              <div className={points >= 800 ? 'text-amber-600 font-black' : ''}>Gold (800)</div>
              <div className={points >= 1500 ? 'text-stone-900 font-black' : ''}>VIP Black (1500)</div>
            </div>
          </div>

        </div>

        {/* Claim Reward Popup Modal */}
        {successClaim && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl border border-stone-200 p-6 max-w-sm w-full space-y-5 shadow-2xl animate-fade-in text-center">
              <div className="w-14 h-14 bg-amber-50 text-amber-500 rounded-full border border-amber-200 flex items-center justify-center mx-auto">
                <Ticket className="w-7 h-7" />
              </div>
              
              <div className="space-y-1.5">
                <h3 className="text-base font-extrabold text-stone-950">Voucher Code Claimed!</h3>
                <p className="text-[11px] text-stone-500 leading-normal">
                  You successfully redeemed <strong className="text-purple-700">{successClaim.pointsCost} Points</strong>. Present the code below to cash-in your reward.
                </p>
              </div>

              <div className="bg-stone-50 rounded-xl p-3 border border-dashed border-stone-300 font-mono text-sm font-bold text-stone-800 text-center select-all">
                {successClaim.code}
              </div>

              <p className="text-[9px] text-stone-400">
                This code has also been appended to your digital order cabinet. It never expires.
              </p>

              <button
                onClick={() => setSuccessClaim(null)}
                className="w-full py-2 bg-purple-950 hover:bg-purple-900 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Close Receipt
              </button>
            </div>
          </div>
        )}

        {/* Reward Items Boutique */}
        <div className="space-y-6">
          <h3 className="text-base font-black text-stone-900 uppercase tracking-wide">
            Loyalty Rewards Boutique
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOYALTY_OFFERS.map((offer) => {
              const canAfford = points >= offer.pointsCost;
              const hasClaimed = claimedRewards.some(cr => cr.title === offer.title);

              return (
                <div 
                  key={offer.id} 
                  className={`bg-white rounded-xl border p-5 flex flex-col justify-between space-y-4 shadow-sm transition-all ${
                    canAfford ? 'border-stone-200 hover:border-purple-300' : 'border-stone-200/60 opacity-70'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] uppercase font-black px-2 py-0.5 rounded-full ${
                        offer.category === 'barber'
                          ? 'bg-amber-50 text-amber-700'
                          : offer.category === 'grocery'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-purple-50 text-purple-700'
                      }`}>
                        {offer.category}
                      </span>
                      <div className="flex items-center gap-1 text-xs font-black text-amber-600 font-mono">
                        <Sparkles className="w-3.5 h-3.5 fill-current" />
                        <span>{offer.pointsCost} pts</span>
                      </div>
                    </div>

                    <h4 className="text-xs font-extrabold text-stone-950 leading-snug">{offer.title}</h4>
                    <p className="text-[10px] text-stone-500 leading-normal line-clamp-3">
                      {offer.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between mt-auto">
                    {hasClaimed ? (
                      <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Redeemed Vouchers (Ready)</span>
                      </span>
                    ) : canAfford ? (
                      <button
                        onClick={() => handleClaim(offer)}
                        className="px-4 py-2 bg-purple-950 hover:bg-purple-900 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
                      >
                        <span>Claim Reward</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <span className="text-[10px] text-stone-400 font-extrabold">
                        Need {offer.pointsCost - points} more pts
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
