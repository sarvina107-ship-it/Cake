'use client';

import React, { useState } from 'react';
import { FAQS } from '@/lib/products';
import { ChevronDown, Mail, Phone, MapPin, Send, HelpCircle, Upload, MessageSquare } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function ContactPage() {
  const { showToast } = useCart();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'Custom Cake Order Inquiry',
    message: '',
    attachmentName: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setForm({ ...form, attachmentName: e.target.files[0].name });
      showToast(`Attached reference file: ${e.target.files[0].name}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Your message has been sent to our pastry concierge! 💌');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold text-[#D87093] uppercase tracking-widest">
          We are Here to Help
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1A1D] mt-1">
          Frequently Asked Questions & Contact
        </h1>
        <p className="text-sm text-[#5C4A4E] mt-2">
          Have a question about lead times, custom tiered wedding cakes, or allergen guidelines? Contact our pastry studio below.
        </p>
      </div>

      {/* QUICK CONTACT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-[#EFE6DD] text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-[#F8E8EE] text-[#D87093] flex items-center justify-center mx-auto mb-2">
            <Phone className="w-5 h-5" />
          </div>
          <h3 className="font-serif font-bold text-base text-[#2C1A1D]">Direct Phone Line</h3>
          <p className="text-xs text-[#8C7A7E]">Mon - Sun: 7:30 AM - 9:00 PM</p>
          <a href="tel:+12125550182" className="text-xs font-bold text-[#D87093] hover:underline block">
            +1 (212) 555-0182
          </a>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-[#EFE6DD] text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-[#FFF8EA] text-[#D4AF37] flex items-center justify-center mx-auto mb-2">
            <Mail className="w-5 h-5" />
          </div>
          <h3 className="font-serif font-bold text-base text-[#2C1A1D]">Concierge Email</h3>
          <p className="text-xs text-[#8C7A7E]">Inquiries & Wedding Tasting</p>
          <a href="mailto:hello@velvetandbloom.com" className="text-xs font-bold text-[#D87093] hover:underline block">
            hello@velvetandbloom.com
          </a>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-[#EFE6DD] text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-[#E8F0EC] text-emerald-700 flex items-center justify-center mx-auto mb-2">
            <MapPin className="w-5 h-5" />
          </div>
          <h3 className="font-serif font-bold text-base text-[#2C1A1D]">Pastry Flagship</h3>
          <p className="text-xs text-[#8C7A7E]">428 Grand Blossom Ave</p>
          <span className="text-xs font-bold text-[#2C1A1D] block">New York, NY 10013</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* FAQ ACCORDION */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <HelpCircle className="w-5 h-5 text-[#D87093]" />
            <h2 className="font-serif text-2xl font-bold text-[#2C1A1D]">Popular Questions</h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-[#EFE6DD] overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between font-serif font-bold text-sm text-[#2C1A1D] hover:text-[#D87093] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#8C7A7E] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#D87093]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 text-xs text-[#5C4A4E] leading-relaxed border-t border-[#F2E8DC] pt-3 animate-fade-in">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-[#EFE6DD] shadow-sm space-y-6">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-bold text-[#2C1A1D]">Send Us a Message</h2>
            <p className="text-xs text-[#8C7A7E]">Attach cake reference photos or ask custom questions.</p>
          </div>

          {submitted ? (
            <div className="bg-[#FAF6F0] p-6 rounded-2xl border border-[#EFE6DD] text-center space-y-2">
              <h3 className="font-serif text-lg font-bold text-[#2C1A1D]">Message Received!</h3>
              <p className="text-xs text-[#5C4A4E]">Our pastry concierge team will reply within 2 business hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#2C1A1D] mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Charlotte Bronte"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2C1A1D] mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2C1A1D] mb-1">Inquiry Subject</label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D]"
                >
                  <option>Custom Cake Order Inquiry</option>
                  <option>Wedding Cake Tasting Booking</option>
                  <option>Catering & Event Pastries</option>
                  <option>General Feedback</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2C1A1D] mb-1">Your Message</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your event date, portion needs, or flavor ideas..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full p-3.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D]"
                />
              </div>

              {/* Photo Upload Mock */}
              <div>
                <label className="block text-xs font-semibold text-[#2C1A1D] mb-1">
                  Upload Cake Design Reference Photo (Optional):
                </label>
                <label className="flex items-center justify-center gap-2 p-3 bg-[#FAF6F0] rounded-xl border border-dashed border-[#D87093]/40 cursor-pointer hover:bg-[#F8E8EE] transition-colors text-xs text-[#5C4A4E]">
                  <Upload className="w-4 h-4 text-[#D87093]" />
                  <span>{form.attachmentName || 'Choose image file (.jpg, .png)'}</span>
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-[#D87093] hover:bg-[#B85B7C] text-white py-3.5 rounded-full text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-all hover:scale-105"
              >
                <Send className="w-4 h-4" />
                <span>Send Message to Concierge</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
