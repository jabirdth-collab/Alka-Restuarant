import { motion } from 'motion/react';
import { Calendar, UtensilsCrossed, MessageSquare } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/restaurantData';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-20">
      
      {/* Immersive Photo Background with Parallax effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-dark/70 via-charcoal/80 to-charcoal-dark z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-dark/60 via-transparent to-charcoal-dark/60 z-10" />
        <motion.img
          src={GENERATED_IMAGES.banquetHero}
          alt="Alka Banquet Hall Luxury Venue"
          referrerPolicy="no-referrer"
          initial={{ scale: 1.15, opacity: 0.85 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 7, ease: 'easeOut' }}
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Decorative Golden Ambient Lights */}
      <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-gold/10 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-72 h-72 bg-gold-dark/15 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8 pb-16">
        
        {/* Subtle Luxury Crest Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/5 backdrop-blur-sm mb-6"
        >
          <span className="w-1.5 h-1.5 bg-gold rounded-full animate-ping" />
          <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-gold-light font-semibold">
            Luxury Dining & Grand Events
          </p>
        </motion.div>

        {/* Major Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 uppercase"
        >
          ALKA RESTAURANT <br />
          <span className="font-gradient-gold font-display font-medium text-3xl sm:text-4.5xl md:text-6.5xl">
            &amp; BANQUET HALL
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-white/95 font-sans leading-relaxed tracking-wide mb-10 font-normal"
        >
          "Perfect Venue For Dining, Birthday Parties &amp; Family Celebrations"
        </motion.p>

        {/* Buttons Group */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md sm:max-w-none mx-auto"
        >
          
          {/* Explore Menu button */}
          <button
            id="hero-explore-menu"
            onClick={() => onScrollToSection('menu')}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-gradient-to-r from-gold-dark to-gold text-charcoal-dark font-bold text-sm uppercase tracking-widest py-4 px-8 rounded-full shadow-lg shadow-gold/20 hover:shadow-gold/40 hover:scale-[1.03] transition-all duration-300 cursor-pointer"
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>Explore Menu</span>
          </button>

          {/* Book Event button */}
          <button
            id="hero-book-event"
            onClick={() => onScrollToSection('booking')}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-charcoal-light hover:bg-charcoal-border border border-gold/40 text-gold-light hover:text-white font-bold text-sm uppercase tracking-widest py-4 px-8 rounded-full shadow-md hover:scale-[1.03] transition-all duration-300 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Event</span>
          </button>

          {/* WhatsApp Direct button */}
          <a
            id="hero-whatsapp-now"
            href="https://wa.me/918252250914?text=Hi%2C%20I%20want%20to%20know%20more%20about%20booking%20and%20dining%20at%20Alka%20Restaurant."
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-green-600 hover:bg-green-700 text-white font-bold text-sm uppercase tracking-widest py-4 px-8 rounded-full shadow-lg hover:scale-[1.03] transition-all duration-300"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WhatsApp Now</span>
          </a>

        </motion.div>

        {/* Feature quick flags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto border-t border-gold/20 pt-8"
        >
          <div className="text-center">
            <p className="text-gold font-display text-xl font-bold">100% AC</p>
            <p className="text-[11px] font-mono text-white/60 uppercase tracking-widest mt-0.5">Dining &amp; Hall</p>
          </div>
          <div className="text-center">
            <p className="text-gold font-display text-xl font-bold">LSKD MALL</p>
            <p className="text-[11px] font-mono text-white/60 uppercase tracking-widest mt-0.5">Station Rd, Dubauli</p>
          </div>
          <div className="text-center">
            <p className="text-gold font-display text-xl font-bold">SPACIOUS</p>
            <p className="text-[11px] font-mono text-white/60 uppercase tracking-widest mt-0.5">Private Parking</p>
          </div>
          <div className="text-center">
            <p className="text-gold font-display text-xl font-bold">PREMIUM</p>
            <p className="text-[11px] font-mono text-white/60 uppercase tracking-widest mt-0.5">Custom Decoration</p>
          </div>
        </motion.div>

      </div>

      {/* Luxury Bottom Border Line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent z-20" />
    </section>
  );
}
