import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, User, Sparkles, AlertCircle, Headphones } from 'lucide-react';
import { ChatMessage, ServiceType } from '../types';

interface ConciergeChatProps {
  isOpen: boolean;
  onClose: () => void;
  points: number;
  currentService: ServiceType;
}

export default function ConciergeChat({ isOpen, onClose, points, currentService }: ConciergeChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      sender: 'assistant',
      text: "Welcome to the OneForAll Elite Concierge. I am your premium personal assistant, active 24/7. How can I facilitate your lifestyle today? I can help you schedule a razor line-up, check on organic grocery shipments, book luxury penthouse suites, or redeem loyalty points.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const quickReplies = [
    { label: 'Book a Barber', text: 'How do I book a Signature Cut & Wash with Marcus?' },
    { label: 'Order Sourdough', text: 'I would like to order fresh organic sourdough bread.' },
    { label: 'Hotel Penthouse', text: 'What is included in the Presidential Penthouse suite?' },
    { label: 'Loyalty Tiers', text: 'Tell me about the loyalty tiers and rewards.' },
  ];

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');

    // Generate response
    setTimeout(() => {
      let replyText = '';
      const textLower = textToSend.toLowerCase();

      if (textLower.includes('barber') || textLower.includes('cut') || textLower.includes('marcus') || textLower.includes('shave')) {
        replyText = "To schedule a luxury grooming appointment, close this chat and click 'Barber' under categories. Select 'Marcus V.' or 'Sasha K.', choose your preferred style, and secure your time-slot. Since you are an Elite member, you will earn loyalty points upon checkout!";
      } else if (textLower.includes('sourdough') || textLower.includes('grocery') || textLower.includes('bread') || textLower.includes('juice')) {
        replyText = "Our fresh, 36-hour wild-fermented Rustic Sourdough and cold-pressed Valencia juices are sourced from local bio-organic farms. Head to 'Grocery' under categories, add items directly to your cart, and click checkout. Deliveries are dispatched immediately with a target arrival under 45 minutes!";
      } else if (textLower.includes('penthouse') || textLower.includes('hotel') || textLower.includes('suite') || textLower.includes('room')) {
        replyText = "The OneForAll Presidential Penthouse is our premier 185m² suite featuring a private rooftop plunge pool, dedicated butler service, and a vintage vinyl listening station. You can check rates and book instantly via the 'Hotel' tab in categories.";
      } else if (textLower.includes('loyalty') || textLower.includes('points') || textLower.includes('tier') || textLower.includes('reward')) {
        replyText = `You currently hold a balance of ${points} Elite Loyalty Points. You can redeem these points for free pour-over espresso, grocery vouchers, or late checkouts. Simply click the "Loyalty Rewards" highlight card on the main dashboard to browse the rewards boutique.`;
      } else {
        replyText = "I would be delighted to assist with that. As a OneForAll Member, you receive absolute priority. Whether you require premium grooming, fresh deliveries, or elite hospitality booking, our dynamic system handles everything seamlessly. Let me know if you would like me to guide you through any specific booking!";
      }

      const assistantMsg: ChatMessage = {
        id: `assist-${Date.now()}`,
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    }, 850);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-sm sm:max-w-md bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col h-[540px] animate-fade-in" id="concierge-chat">
      
      {/* Chat Header */}
      <div className="bg-purple-950 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center border border-amber-500/30">
            <Headphones className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h4 className="font-bold text-sm tracking-wide flex items-center gap-1.5">
              OneForAll Concierge
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            </h4>
            <span className="text-[10px] text-purple-200 font-semibold uppercase tracking-wider">
              24/7 Luxury Assistant
            </span>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4.5 h-4.5" />
        </button>
      </div>

      {/* Messages Window */}
      <div className="flex-1 overflow-y-auto p-4 bg-stone-50 space-y-4">
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
              msg.sender === 'user' 
                ? 'bg-purple-600 text-white' 
                : 'bg-amber-500 text-black border border-amber-400'
            }`}>
              {msg.sender === 'user' ? 'U' : 'C'}
            </div>

            {/* Bubble */}
            <div className={`max-w-[75%] rounded-2xl p-3 text-xs leading-relaxed ${
              msg.sender === 'user'
                ? 'bg-purple-900 text-white rounded-tr-none shadow-sm'
                : 'bg-white text-stone-800 border border-stone-150 rounded-tl-none shadow-sm'
            }`}>
              <p>{msg.text}</p>
              <span className={`block text-[9px] mt-1 text-right ${
                msg.sender === 'user' ? 'text-purple-300' : 'text-stone-400'
              }`}>
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Suggested Quick Replies */}
      <div className="p-2 border-t border-stone-100 bg-white overflow-x-auto flex gap-2 shrink-0">
        {quickReplies.map((qr) => (
          <button
            key={qr.label}
            onClick={() => handleSendMessage(qr.text)}
            className="px-3 py-1.5 bg-purple-50 text-purple-700 hover:bg-purple-100 rounded-full text-[10px] font-bold border border-purple-200/40 transition-colors whitespace-nowrap cursor-pointer"
          >
            {qr.label}
          </button>
        ))}
      </div>

      {/* Text Input Panel */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputValue);
        }}
        className="p-3 border-t border-stone-100 bg-white flex items-center gap-2"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask your lifestyle assistant..."
          className="flex-1 border border-stone-200 rounded-full px-4 py-2.5 text-xs focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-200 transition-all bg-stone-50/50"
        />
        <button
          type="submit"
          className="p-2.5 bg-purple-950 text-white rounded-full hover:bg-purple-900 active:scale-95 transition-all flex items-center justify-center cursor-pointer disabled:opacity-40"
          disabled={!inputValue.trim()}
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>

    </div>
  );
}
