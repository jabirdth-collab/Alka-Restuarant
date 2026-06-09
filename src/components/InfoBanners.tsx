import { motion } from 'motion/react';
import { Wind, ShieldCheck, HeartHandshake, Award, GlassWater, Sparkles } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/restaurantData';

export default function InfoBanners() {
  return (
    <>
      {/* SECTION 1: FAMILY RESTAURANT UTILITY MAP (id="restaurant-info") */}
      <section id="restaurant-info" className="py-24 bg-charcoal-dark relative overflow-hidden border-b border-gold/10">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-gold/5 rounded-full filter blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Block Left */}
            <div className="lg:col-span-6 relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-gold-dark to-gold rounded-3xl blur-md opacity-30 group-hover:opacity-45 transition duration-500" />
              <div className="relative h-96 rounded-3xl overflow-hidden border border-gold/25 bg-charcoal">
                <img
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
                  alt="Alka Air Conditioned Family Restaurant Interior"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
                
                {/* Floating detail tag */}
                <span className="absolute bottom-6 left-6 bg-charcoal-dark/95 border border-gold/30 rounded-2xl py-3 px-5 text-xs text-white/90 shadow-xl backdrop-blur-sm flex items-center gap-2">
                  <Wind className="w-4 h-4 text-gold animate-spin" />
                  <span>Centralized AC System Active</span>
                </span>
              </div>
            </div>

            {/* Written Block Right */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-gold font-mono uppercase tracking-[0.2em] text-xs font-semibold">
                Pure Family Comfort
              </p>
              
              <h2 className="font-display text-2xl sm:text-4.5xl font-bold tracking-tight text-white uppercase leading-tight">
                Premium A/C Family <br />
                <span className="font-gradient-gold">Dining Restaurant</span>
              </h2>

              <p className="text-white/80 text-sm sm:text-base leading-relaxed font-sans">
                At Alka Restaurant, we understand that great food is best enjoyed in absolute comfort. Our family dining room features a fully <strong className="text-gold-light">Centralized Air-Conditioned zone</strong> with separate seating booths designed to give you and your loved ones absolute privacy.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 text-xs tracking-wide">
                
                <div className="flex gap-3 items-start">
                  <span className="p-2 rounded-lg bg-gold/15 text-gold border border-gold/25"><ShieldCheck className="w-4 h-4" /></span>
                  <div>
                    <h4 className="font-display font-semibold text-white uppercase mb-1">Ultra-Hygienic Areas</h4>
                    <p className="text-white/60 text-11px font-sans leading-relaxed">Continuous sanitization, immaculate dining sets, and polite servers.</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <span className="p-2 rounded-lg bg-gold/15 text-gold border border-gold/25"><Award className="w-4 h-4" /></span>
                  <div>
                    <h4 className="font-display font-semibold text-white uppercase mb-1">Authentic Recipes</h4>
                    <p className="text-white/60 text-11px font-sans leading-relaxed">Traditional spices from Champaran and Mughal kitchens compiled fresh.</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <span className="p-2 rounded-lg bg-gold/15 text-gold border border-gold/25"><GlassWater className="w-4 h-4" /></span>
                  <div>
                    <h4 className="font-display font-semibold text-white uppercase mb-1">Clean Wash Bays</h4>
                    <p className="text-white/60 text-11px font-sans leading-relaxed">Spacious modern washing sinks and pristine separate cabins.</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <span className="p-2 rounded-lg bg-gold/15 text-gold border border-gold/25"><HeartHandshake className="w-4 h-4" /></span>
                  <div>
                    <h4 className="font-display font-semibold text-white uppercase mb-1">Warm Hospitality</h4>
                    <p className="text-white/60 text-11px font-sans leading-relaxed">Dedicated waiters who guide you through the spicy multi-cuisine options.</p>
                  </div>
                </div>

              </div>

              <div className="pt-4">
                <p className="text-[10px] text-white/50 font-mono uppercase tracking-widest">
                  Perfect For • Sunday Dinners • Office Lunches • Kitty Parties
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: BANQUET EVENT VENUE (id="banquet-info") */}
      <section id="banquet-info" className="py-24 bg-charcoal relative overflow-hidden border-b border-gold/10">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-gold/5 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Written Block Left */}
            <div className="lg:col-span-6 space-y-6 lg:order-1 order-2">
              <p className="text-gold font-mono uppercase tracking-[0.2em] text-xs font-semibold">
                Dignified Celebrations
              </p>
              
              <h2 className="font-display text-2xl sm:text-4.5xl font-bold tracking-tight text-white uppercase leading-tight">
                Alka Grand Banquet <br />
                <span className="font-gradient-gold">&amp; Celebration Hall</span>
              </h2>

              <p className="text-white/80 text-sm sm:text-base leading-relaxed font-sans">
                Host your life's most unforgettable milestones with royal elegance. Alka Banquet Hall can easily accommodate crowds ranging from <strong className="text-gold-light">50 up to 400+ guests</strong>. We specialize in providing customized balloon background panels, fresh floral wedding arches, central high AC comfort, and premium event catering.
              </p>

              <div className="space-y-4 pt-4 text-xs tracking-wide">
                
                <div className="flex gap-4 items-start border-l-2 border-gold pl-4 py-1">
                  <div>
                    <h4 className="font-display font-semibold text-white uppercase mb-1">Birthday Celebration Decor</h4>
                    <p className="text-white/60 font-sans leading-relaxed">Premium black, silver, and gold balloon designs, special cake dynamic table backdrops, and modern lighting systems.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start border-l-2 border-gold pl-4 py-1">
                  <div>
                    <h4 className="font-display font-semibold text-white uppercase mb-1">Anniversary &amp; Ring Ceremony Stage</h4>
                    <p className="text-white/60 font-sans leading-relaxed">Romantic high-end fresh rose stage decorations, majestic bride &amp; groom sofa units, and photo-ready lightning setups.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start border-l-2 border-gold pl-4 py-1">
                  <div>
                    <h4 className="font-display font-semibold text-white uppercase mb-1">In-house Professional Catering</h4>
                    <p className="text-white/60 font-sans leading-relaxed">Delight your guests with custom multi-course menus served directly onto banquet buffet tables by trained catering professionals.</p>
                  </div>
                </div>

              </div>

              <div className="pt-4">
                <p className="text-[10px] text-gold-light/60 font-mono uppercase tracking-widest">
                  Capacity: Up to 400 People • Central AC • High-End Lighting &amp; Sound
                </p>
              </div>

            </div>

            {/* Visual Block Right */}
            <div className="lg:col-span-6 relative group lg:order-2 order-1">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-gold-dark to-gold rounded-3xl blur-md opacity-30 group-hover:opacity-45 transition duration-500" />
              <div className="relative h-96 rounded-3xl overflow-hidden border border-gold/25 bg-charcoal">
                <img
                  src={GENERATED_IMAGES.banquetStage}
                  alt="Alka Banquet Marriage Hall Stage Flower Setup"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
                
                {/* Floating detail tag */}
                <span className="absolute bottom-6 right-6 bg-charcoal-dark/95 border border-gold/30 rounded-2xl py-3 px-5 text-xs text-white/90 shadow-xl backdrop-blur-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-gold animate-pulse" />
                  <span>100% Customized Event Lighting</span>
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
