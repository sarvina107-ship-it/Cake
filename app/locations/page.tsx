'use client';

import React, { useState } from 'react';
import { CAFE_LOCATIONS } from '@/lib/products';
import { MapPin, Phone, Clock, Calendar, Users, CheckCircle2, Sparkles, Utensils } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function LocationsPage() {
  const { showToast } = useCart();

  const [bookingBranch, setBookingBranch] = useState(CAFE_LOCATIONS[0].id);
  const [bookingDate, setBookingDate] = useState('2026-08-20');
  const [bookingTime, setBookingTime] = useState('14:30');
  const [guests, setGuests] = useState(2);
  const [seating, setSeating] = useState('Garden terrace booth');
  const [occasion, setOccasion] = useState('Casual Coffee & Cake');
  const [name, setName] = useState('Sophia Loren');
  const [phone, setPhone] = useState('+1 (555) 987-6543');

  const [confirmedBooking, setConfirmedBooking] = useState<any>(null);

  const handleReserveTable = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `TBL-${Math.floor(1000 + Math.random() * 9000)}`;
    const branchObj = CAFE_LOCATIONS.find((l) => l.id === bookingBranch);

    const booking = {
      code,
      branchName: branchObj?.name,
      date: bookingDate,
      time: bookingTime,
      guests,
      seating,
      name
    };

    setConfirmedBooking(booking);
    showToast(`Table reserved successfully! Booking Code: ${code} 🥂`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold text-[#D87093] uppercase tracking-widest">
          Sanctuaries of Taste
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1A1D] mt-1">
          Our Cafe Locations & Table Booking
        </h1>
        <p className="text-sm text-[#5C4A4E] mt-2">
          Visit our soft pastel cafe spaces for afternoon tea, artisanal espresso, or reserve a table for special celebrations.
        </p>
      </div>

      {/* LOCATIONS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CAFE_LOCATIONS.map((loc) => (
          <div key={loc.id} className="bg-white p-6 rounded-3xl border border-[#EFE6DD] pastel-shadow flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  {loc.status}
                </span>
                <span className="text-xs text-[#8C7A7E] font-medium">Flagship</span>
              </div>

              <h3 className="font-serif font-bold text-lg text-[#2C1A1D] leading-snug">{loc.name}</h3>

              <div className="space-y-2 text-xs text-[#5C4A4E]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#D87093] shrink-0 mt-0.5" />
                  <span>{loc.address}, {loc.city}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#D87093] shrink-0" />
                  <span>{loc.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#D87093] shrink-0" />
                  <span>{loc.hours}</span>
                </div>
              </div>
            </div>

            {/* Features Tags */}
            <div className="pt-4 border-t border-[#F2E8DC] flex flex-wrap gap-1.5">
              {loc.features.map((feat) => (
                <span key={feat} className="bg-[#FAF6F0] text-[#5C4A4E] text-[10px] px-2 py-0.5 rounded-md border border-[#EFE6DD]">
                  {feat}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* TABLE RESERVATION FORM */}
      <div className="bg-white p-8 sm:p-12 rounded-[2.5rem] border border-[#EFE6DD] shadow-lg max-w-4xl mx-auto space-y-8">
        <div className="text-center max-w-lg mx-auto">
          <div className="w-12 h-12 rounded-full bg-[#F8E8EE] text-[#D87093] flex items-center justify-center mx-auto mb-2">
            <Utensils className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#2C1A1D]">Reserve a Table</h2>
          <p className="text-xs text-[#5C4A4E] mt-1">Book your table online with instant confirmation.</p>
        </div>

        {confirmedBooking ? (
          <div className="bg-[#FFF8EA] p-8 rounded-3xl border border-[#F2E8DC] text-center space-y-4 animate-fade-in">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="font-serif text-2xl font-bold text-[#2C1A1D]">Table Booking Confirmed!</h3>
            <p className="text-xs text-[#5C4A4E]">
              We look forward to welcoming you, <strong>{confirmedBooking.name}</strong>!
            </p>

            <div className="bg-white p-4 rounded-2xl border border-[#EFE6DD] max-w-md mx-auto text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-[#8C7A7E]">Confirmation Code:</span>
                <span className="font-bold text-[#D87093]">{confirmedBooking.code}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C7A7E]">Location:</span>
                <span className="font-bold text-[#2C1A1D]">{confirmedBooking.branchName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C7A7E]">Date & Time:</span>
                <span className="font-bold text-[#2C1A1D]">{confirmedBooking.date} at {confirmedBooking.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C7A7E]">Guests & Seating:</span>
                <span className="font-bold text-[#2C1A1D]">{confirmedBooking.guests} Guests ({confirmedBooking.seating})</span>
              </div>
            </div>

            <button
              onClick={() => setConfirmedBooking(null)}
              className="bg-[#D87093] hover:bg-[#B85B7C] text-white px-6 py-2.5 rounded-full text-xs font-bold transition-colors"
            >
              Make Another Reservation
            </button>
          </div>
        ) : (
          <form onSubmit={handleReserveTable} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2C1A1D] mb-1">Select Cafe Location</label>
                <select
                  value={bookingBranch}
                  onChange={(e) => setBookingBranch(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D]"
                >
                  {CAFE_LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>{loc.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1A1D] mb-1">Number of Guests</label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D]"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1A1D] mb-1">Reservation Date</label>
                <input
                  type="date"
                  required
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1A1D] mb-1">Time Slot</label>
                <select
                  value={bookingTime}
                  onChange={(e) => setBookingTime(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D]"
                >
                  <option value="10:00">10:00 AM (Morning Tea)</option>
                  <option value="12:30">12:30 PM (Lunch & Coffee)</option>
                  <option value="14:30">02:30 PM (Afternoon Pastry)</option>
                  <option value="17:00">05:00 PM (Evening Lounge)</option>
                  <option value="19:00">07:00 PM (Dessert & Wine)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1A1D] mb-1">Seating Area</label>
                <select
                  value={seating}
                  onChange={(e) => setSeating(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D]"
                >
                  <option>Garden terrace booth</option>
                  <option>Indoor velvet sofa lounge</option>
                  <option>Barista espresso counter</option>
                  <option>Window flower view</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1A1D] mb-1">Occasion</label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D]"
                >
                  <option>Casual Coffee & Cake</option>
                  <option>Birthday Celebration</option>
                  <option>Anniversary / Date</option>
                  <option>Business Meeting</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1A1D] mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1A1D] mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#D87093] hover:bg-[#B85B7C] text-white py-4 rounded-full text-sm font-bold shadow-lg shadow-[#D87093]/20 transition-all hover:scale-105"
            >
              Confirm Table Reservation
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
