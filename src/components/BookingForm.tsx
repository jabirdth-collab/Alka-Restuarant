import { useState, ChangeEvent, FormEvent } from 'react';
import { CalendarDays, Phone, User, Users, FileText, Send, Sparkles } from 'lucide-react';
import { BookingData } from '../types';

export default function BookingForm() {
  const [formData, setFormData] = useState<BookingData>({
    name: '',
    phone: '',
    eventType: 'Birthday Celebration',
    eventDate: '',
    guests: '150',
    requirements: '',
  });

  const eventTypes = [
    'Birthday Celebration',
    'Marriage Anniversary',
    'Ring Ceremony / Engagement',
    'Family Function',
    'Stage Decoration & Party Hall',
    'Luxury Corporate Meeting',
    'Social Gathering / Celebration',
  ];

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.eventDate) {
      alert('Please fill out Name, Phone and Event Date to submit.');
      return;
    }

    // Format perfect request message
    const formattedMessage = `━━━━━━━━━━━━━━\n🏆 ALKA RESTAURANT & BANQUET HALL\n📋 EVENT BOOKING REQUEST\n\n👤 Name:\n${formData.name}\n\n📞 Phone:\n${formData.phone}\n\n🎉 Event Type:\n${formData.eventType}\n\n📅 Event Date:\n${formData.eventDate}\n\n👥 Guests:\n${formData.guests}\n\n📝 Requirement:\n${formData.requirements || 'N/A'}\n━━━━━━━━━━━━━━\nPlease contact customer.\n━━━━━━━━━━━━━━`;

    // Encode URL and trigger WhatsApp redirection
    const encodedMessage = encodeURIComponent(formattedMessage);
    const whatsappUrl = `https://wa.me/918252250914?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="booking" className="py-24 bg-charcoal-dark border-t border-b border-gold/15 relative">
      
      {/* Decorative Elements */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-gold/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute left-0 top-0 w-80 h-80 bg-gold-dark/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Module Header */}
        <div className="text-center mb-16">
          <p className="text-gold font-mono uppercase tracking-[0.25em] text-xs font-semibold mb-2">
            Seamless Planning
          </p>
          <h2 className="font-display text-3xl sm:text-4.5xl font-bold tracking-tight text-white uppercase">
            Book Our Spaces
          </h2>
          <div className="h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent w-36 mx-auto mt-4 mb-3" />
          <p className="text-white/60 text-sm font-sans max-w-sm mx-auto">
            Plan your special celebrations with us. Fill the request form and our planner will contact you immediately!
          </p>
        </div>

        {/* Booking Card Grid */}
        <div className="bg-charcoal border border-gold/20 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12">
          
          {/* Informational Column Left */}
          <div className="md:col-span-5 p-8 sm:p-10 bg-gradient-to-b from-charcoal to-charcoal-dark border-b md:border-b-0 md:border-r border-gold/15 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-gold mb-6 uppercase tracking-wider font-display font-semibold text-lg">
                <Sparkles className="w-5 h-5" />
                <span>Alka Events</span>
              </div>
              
              <h3 className="font-display text-2xl font-bold text-white uppercase leading-tight mb-4">
                Let Us Organize Your Perfect Event
              </h3>
              
              <p className="text-white/70 text-xs sm:text-sm font-sans leading-relaxed mb-6">
                Our Banquet and Dining Team makes your special celebrations extraordinary. We handle stage lights, custom balloon/flower panels, and warm multi-cuisine catering.
              </p>

              <ul className="space-y-3.5 text-xs text-white/80 font-sans">
                <li className="flex items-center gap-2.5">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                  <span>Central High Air-Conditioning</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                  <span>Seating Capacity of 50 to 400+</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                  <span>Complete Catering and Custom Decorations</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                  <span>Dedicated Event Manager support</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 border-t border-gold/10 pt-6">
              <p className="text-[10px] uppercase font-mono tracking-widest text-[#88888e]">
                Direct Booking Hotline
              </p>
              <a href="tel:8252250914" className="text-gold font-mono font-bold text-base hover:text-gold-light transition-colors mt-1 block">
                +91 82522 50914
              </a>
            </div>
          </div>

          {/* Form Column Right */}
          <form id="event-booking-form" onSubmit={handleSubmit} className="md:col-span-7 p-8 sm:p-10 space-y-6">
            <h4 className="font-display text-lg font-bold text-white uppercase tracking-wide">
              Event Details Form
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Name Field */}
              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-mono tracking-wider text-white/60">
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gold">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    id="book-form-name"
                    type="text"
                    name="name"
                    required
                    placeholder="Enter customer name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-charcoal-dark border border-gold/20 rounded-xl py-3 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors placeholder:text-white/20"
                  />
                </div>
              </div>

              {/* Phone Field */}
              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-mono tracking-wider text-white/60">
                  Phone Number
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gold">
                    <Phone className="w-4 h-4" />
                  </span>
                  <input
                    id="book-form-phone"
                    type="tel"
                    name="phone"
                    required
                    placeholder="e.g. 8252250914"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-charcoal-dark border border-gold/20 rounded-xl py-3 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors placeholder:text-white/20"
                  />
                </div>
              </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* Event Type Dropdown */}
              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-mono tracking-wider text-white/60">
                  Event Type
                </label>
                <div className="relative">
                  <select
                    id="book-form-event"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleInputChange}
                    className="w-full bg-charcoal-dark border border-gold/20 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                  >
                    {eventTypes.map((type) => (
                      <option key={type} className="bg-charcoal text-white" value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Event Date Picker */}
              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-mono tracking-wider text-white/60">
                  Event Date
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gold">
                    <CalendarDays className="w-4 h-4" />
                  </span>
                  <input
                    id="book-form-date"
                    type="date"
                    name="eventDate"
                    required
                    value={formData.eventDate}
                    onChange={handleInputChange}
                    className="w-full bg-charcoal-dark border border-gold/20 rounded-xl py-3 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                  />
                </div>
              </div>

            </div>

            {/* Guest count */}
            <div className="space-y-1.5">
              <label className="block text-[10px] uppercase font-mono tracking-wider text-white/60 flex justify-between items-center">
                <span>Number of Expected Guests</span>
                <span className="text-gold font-bold font-mono">
                  {formData.guests} Guests
                </span>
              </label>
              <div className="relative flex items-center gap-3">
                <span className="text-white/40"><Users className="w-4.5 h-4.5" /></span>
                <input
                  id="book-form-guests"
                  type="range"
                  name="guests"
                  min="20"
                  max="500"
                  step="10"
                  value={formData.guests}
                  onChange={handleInputChange}
                  className="w-full h-1 bg-charcoal-light rounded-lg appearance-none cursor-pointer accent-gold"
                />
              </div>
            </div>

            {/* Special Requirement Text Area */}
            <div className="space-y-1.5">
              <label className="block text-[10px] uppercase font-mono tracking-wider text-white/60">
                Special Requirements &amp; Decors
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-gold">
                  <FileText className="w-4 h-4" />
                </span>
                <textarea
                  id="book-form-requirements"
                  name="requirements"
                  rows={3}
                  placeholder="e.g. stage flowers decor preference, cake table arrangements, special vegetarian caterings etc..."
                  value={formData.requirements}
                  onChange={handleInputChange}
                  className="w-full bg-charcoal-dark border border-gold/20 rounded-xl py-3 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors placeholder:text-white/20"
                />
              </div>
            </div>

            {/* Submit CTA */}
            <button
              id="booking-form-submit"
              type="submit"
              className="w-full py-4 rounded-full bg-gradient-to-r from-gold-dark to-gold text-charcoal-dark font-display font-extrabold text-xs tracking-widest uppercase flex items-center justify-center gap-2 hover:scale-[1.01] shadow-lg shadow-gold/25 transition-transform cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Book Space on WhatsApp</span>
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}
