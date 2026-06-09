import { Phone, MessageSquare, MapPin, Clock, Star } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Family Restaurant', id: 'restaurant-info' },
    { name: 'Spacious Banquet', id: 'banquet-info' },
    { name: 'Visual Gallery', id: 'gallery' },
    { name: 'Gourmet Menu', id: 'menu' },
    { name: 'Google Reviews', id: 'reviews' },
    { name: 'Event Booking', id: 'booking' },
    { name: 'Contact & Map', id: 'contact' },
  ];

  return (
    <footer id="footer-section" className="bg-[#040507] border-t border-gold/25 py-16 text-center select-none">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Brand Crest */}
        <div className="flex flex-col items-center space-y-3">
          <div className="w-10 h-10 rounded-full border border-gold/45 bg-gold/5 flex items-center justify-center text-gold mb-1">
            <Star className="w-5 h-5 fill-current animate-pulse" />
          </div>
          <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-widest text-white uppercase">
            ALKA RESTAURANT &amp; BANQUET
          </p>
          <div className="h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent w-40" />
          <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-gold-light font-semibold">
            Perfect Venue For Dining, Birthday Parties &amp; Family Celebrations
          </p>
        </div>

        {/* Center-aligned Navigation Links */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 max-w-2xl mx-auto pt-2">
          {quickLinks.map((link) => (
            <button
              key={link.id}
              id={`footer-link-${link.id}`}
              onClick={() => onNavigate(link.id)}
              className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-white/60 hover:text-gold transition-colors duration-200 cursor-pointer"
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Center-aligned Coordinates / Contact Specs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 max-w-3xl mx-auto border-t border-gold/15 text-center">
          
          {/* Address Card */}
          <div className="flex flex-col items-center space-y-2">
            <div className="w-8 h-8 rounded-full bg-gold/5 border border-gold/20 flex items-center justify-center text-gold mb-1">
              <MapPin className="w-4 h-4" />
            </div>
            <p className="text-xs uppercase font-mono tracking-widest text-[#88888e] font-semibold">
              Location Address
            </p>
            <p className="text-xs text-white/80 leading-relaxed font-sans max-w-[220px]">
              LSKD Mall, Station Road, Dighwa Dubauli North, Bihar - 841413
            </p>
          </div>

          {/* Contact Methods */}
          <div className="flex flex-col items-center space-y-2">
            <div className="w-8 h-8 rounded-full bg-gold/5 border border-gold/20 flex items-center justify-center text-gold mb-1">
              <Phone className="w-4 h-4" />
            </div>
            <p className="text-xs uppercase font-mono tracking-widest text-[#88888e] font-semibold">
              Get In Touch
            </p>
            <a href="tel:8252250914" className="text-xs text-white hover:text-gold transition-colors font-mono font-bold block">
              +91 82522 50914
            </a>
            <a href="mailto:info@alkadubauli.com" className="text-xs text-white/50 hover:text-gold transition-colors block">
              info@alkadubauli.com
            </a>
          </div>

          {/* Timings */}
          <div className="flex flex-col items-center space-y-2">
            <div className="w-8 h-8 rounded-full bg-gold/5 border border-gold/20 flex items-center justify-center text-gold mb-1">
              <Clock className="w-4 h-4" />
            </div>
            <p className="text-xs uppercase font-mono tracking-widest text-[#88888e] font-semibold">
              Operational Hours
            </p>
            <p className="text-xs text-white/80 font-sans">
              Daily: 10:00 AM - 10:30 PM
            </p>
            <p className="text-[10px] text-gold-light font-semibold font-mono uppercase tracking-widest">
              Available 365 Days
            </p>
          </div>

        </div>

        {/* Footer Bottom / Meta */}
        <div className="pt-8 border-t border-white/5 text-[10px] sm:text-xs text-white/40 space-y-3 font-sans">
          <p className="tracking-wide">
            &copy; {new Date().getFullYear()} Alka Restaurant &amp; Banquet Hall. All Rights Reserved.
          </p>
          <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#55555d]">
            Top-Tier Event Hosting &amp; Delicacies at LSKD Mall
          </p>
        </div>

      </div>
    </footer>
  );
}
