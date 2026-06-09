import { motion } from 'motion/react';
import { Users, Sparkles, Cake, Heart, Calendar, Utensils, IndianRupee, Trophy } from 'lucide-react';

export default function About() {
  const whyChooseUsData = [
    {
      title: 'Family Dining',
      desc: 'Elegant, private spaces with a safe and comfortable environment perfect for dining with loved ones.',
      icon: Users,
    },
    {
      title: 'Premium Ambience',
      desc: 'Central air conditioning, sparkling crystal chandeliers, and curated golden lighting for a royal touch.',
      icon: Sparkles,
    },
    {
      title: 'Birthday Party Setup',
      desc: 'Beautiful customized balloon decorators and specialized photo backdrops designed specifically for the guest of honor.',
      icon: Cake,
    },
    {
      title: 'Anniversary Decoration',
      desc: 'Romantic stage layouts, candlelit family dining arrangements, and elegant floral structures to celebrate forever.',
      icon: Heart,
    },
    {
      title: 'Event Booking',
      desc: 'Effortless reservations for up to 400+ guests. Perfect for rings ceremonies, corporate stages, and meet-and-greets.',
      icon: Calendar,
    },
    {
      title: 'Delicious Food',
      desc: 'Multi-cuisine recipes compiled by experienced chefs including authentic dum Biryanis, rich Tandoors, and rich Veg curries.',
      icon: Utensils,
    },
    {
      title: 'Affordable Packages',
      desc: 'Crystal-clear billing and highly competitive rates tailored precisely to your budget without hidden decoration costs.',
      icon: IndianRupee,
    },
    {
      title: 'Parking Facility',
      desc: 'Ample secure parking space within the LSKD mall compound to receive your guests in style.',
      icon: Trophy, // Or Car, let's use Car since Car represents parking perfectly! Wait, we can import Car and use it! Let's edit to import Car, it's very clean.
    },
  ];

  return (
    <section id="about" className="py-24 bg-charcoal relative">
      
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-gold/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          <div className="lg:col-span-5">
            <p className="text-gold font-mono uppercase tracking-[0.2em] text-xs font-semibold mb-3">
              Heritage of hospitality
            </p>
            <h2 className="font-display text-3xl sm:text-4.5xl font-bold tracking-tight text-white uppercase leading-tight mb-6">
              Welcome to Alka Restaurant <br />
              <span className="font-gradient-gold font-display font-medium">
                &amp; Banquet Hall
              </span>
            </h2>
            <div className="h-0.5 bg-gradient-to-r from-gold to-transparent w-24 mb-6" />
          </div>

          <div className="lg:col-span-7 space-y-6 text-white/85 text-sm sm:text-base leading-relaxed font-sans">
            <p>
              Located centrally at the top level of the premium <strong className="text-gold-light">LSKD Mall on Station Road in Dighwa Dubauli North, Bihar</strong>, Alka Restaurant &amp; Banquet Hall stands as the premier destination for food lovers and event hosts alike. 
            </p>
            
            <p>
              Our establishment seamlessly integrates a fully <strong className="text-gold-light">Central Air-Conditioned (AC) family dining restaurant</strong> with a spacious, beautifully-adorned banquet and marriage reception hall. Whether you are craving an authentic clay-grilled Tikka with Biryani or planning to host a luxury function, we provide the ultimate level of service and elegant decor.
            </p>

            <blockquote className="border-l-2 border-gold pl-4 py-2 italic text-gold-light/90 text-sm">
              "We specialize in hosting memorable Birthday Celebrations, Marriage Anniversaries, Corporate Events, Ring Ceremonies, and providing top-tier Catering Services with a strictly premium, family-friendly touch."
            </blockquote>
          </div>

        </div>

        {/* Why Choose Us Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-gold font-mono uppercase tracking-[0.25em] text-xs font-semibold mb-2">
            Why Choose Us
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white uppercase">
            Designed for Perfect Moments
          </h3>
          <p className="text-white/60 text-sm mt-3 font-sans">
            We deliver state-of-the-art infrastructure and unmatched culinary standards in Dighwa Dubauli North.
          </p>
        </div>

        {/* Why Choose Us Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUsData.map((card, idx) => {
            const IconComponent = card.icon;
            return (
              <motion.div
                key={idx}
                id={`why-card-${idx}`}
                whileHover={{ y: -6, borderColor: 'rgba(212, 175, 55, 0.6)', backgroundColor: 'rgba(22, 27, 34, 0.7)' }}
                viewport={{ once: true }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="p-6 rounded-2xl border border-gold/15 bg-charcoal-light/40 backdrop-blur-sm transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center mb-5 text-gold">
                  <IconComponent className="w-5 h-5" />
                </div>
                
                <h4 className="font-display text-lg font-semibold text-white tracking-wide mb-2 uppercase">
                  {card.title}
                </h4>
                
                <p className="text-xs sm:text-sm text-white/70 font-sans leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
