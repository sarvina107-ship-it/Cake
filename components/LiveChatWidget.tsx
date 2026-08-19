'use client';

import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles, User, Bot } from 'lucide-react';

export const LiveChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMsg, setInputMsg] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string; time: string }>>([
    {
      sender: 'bot',
      text: 'Bonjour! Welcome to Velvet & Bloom 👋 How can our pastry team assist your sweet cravings today?',
      time: 'Just now'
    }
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const userText = inputMsg.trim();
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages((prev) => [...prev, { sender: 'user', text: userText, time: now }]);
    setInputMsg('');

    // Instant bot response simulation
    setTimeout(() => {
      let reply = "Thank you for asking! We'd be happy to help with your cake order or reservation.";
      const lower = userText.toLowerCase();
      if (lower.includes('deliver') || lower.includes('shipping')) {
        reply = 'We deliver across town in refrigerated vehicles! Free delivery on orders over $50 🚚';
      } else if (lower.includes('custom') || lower.includes('design') || lower.includes('tier')) {
        reply = 'You can build your dream custom cake using our 3D interactive Custom Cake Builder on the top menu! ✨';
      } else if (lower.includes('table') || lower.includes('reserve') || lower.includes('book')) {
        reply = 'You can reserve a cozy table in any of our 3 cafe branches via the Locations & Tables page!';
      } else if (lower.includes('allergy') || lower.includes('gluten') || lower.includes('vegan')) {
        reply = 'We have certified Gluten-Free sponges and Vegan oat milk beverages! Check out our catalog filters.';
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: reply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    }, 900);
  };

  return (
    <div className="fixed bottom-6 left-6 z-40">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-[#D87093] hover:bg-[#B85B7C] text-white p-3.5 rounded-full shadow-xl border-2 border-white flex items-center gap-2 transition-all duration-300 hover:scale-105"
          aria-label="Open Live Chat Support"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="hidden sm:inline text-xs font-semibold pr-1">Chat with Us</span>
        </button>
      ) : (
        <div className="w-80 sm:w-96 bg-[#FAF6F0] rounded-3xl shadow-2xl border border-[#F2E8DC] overflow-hidden flex flex-col h-[460px] animate-fade-in">
          {/* Header */}
          <div className="bg-[#2C1A1D] text-[#FAF6F0] p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#F8E8EE] text-[#D87093] flex items-center justify-center font-bold text-sm">
                VB
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white leading-none">Concierge Support</h4>
                <span className="text-[10px] text-[#F8E8EE] flex items-center gap-1 mt-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                  Online | Pastry Concierge
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-[#C4B5A5] hover:text-white hover:bg-white/10"
              aria-label="Close Chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#FAF6F0]">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-full bg-[#F8E8EE] text-[#D87093] flex items-center justify-center text-xs shrink-0 mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[78%] p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#D87093] text-white rounded-tr-none shadow-sm'
                      : 'bg-white text-[#2C1A1D] rounded-tl-none border border-[#EFE6DD] shadow-sm'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span
                    className={`block text-[9px] mt-1 text-right ${
                      msg.sender === 'user' ? 'text-white/80' : 'text-[#8C7A7E]'
                    }`}
                  >
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Input field */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-[#EFE6DD] flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask about cakes, delivery, tables..."
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              className="flex-1 px-3.5 py-2 bg-[#FAF6F0] rounded-full text-xs border border-[#EFE6DD] focus:outline-none focus:border-[#D87093] text-[#2C1A1D]"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-full bg-[#D87093] hover:bg-[#B85B7C] text-white flex items-center justify-center shrink-0 transition-colors"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
