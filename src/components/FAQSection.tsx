import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { FAQS } from '../data/restaurantData';

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>('q1'); // Open first item by default

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faqs" className="py-24 bg-charcoal-dark border-t border-gold/10 relative">
      
      {/* Decorative Golden Blur */}
      <div className="absolute left-0 top-1/3 w-64 h-64 bg-gold/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Module Header */}
        <div className="text-center mb-16">
          <p className="text-gold font-mono uppercase tracking-[0.25em] text-xs font-semibold mb-2">
            Ask Us Anything
          </p>
          <h2 className="font-display text-3xl sm:text-4.5xl font-bold tracking-tight text-white uppercase">
            Frequently Asked Queries
          </h2>
          <div className="h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent w-36 mx-auto mt-4 mb-3" />
          <p className="text-white/60 text-sm font-sans max-w-sm mx-auto">
            Find quick clarifications about capacities, decorations, and food guidelines.
          </p>
        </div>

        {/* Collapsible Accordion Group */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className="rounded-2xl border border-gold/15 bg-charcoal/50 overflow-hidden backdrop-blur-sm transition-all duration-300"
              >
                
                {/* Accordion Trigger Header */}
                <button
                  id={`faq-btn-${faq.id}`}
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left hover:bg-gold/5 transition-colors cursor-pointer"
                >
                  <div className="flex gap-3.5 items-start">
                    <span className="text-gold mt-1 flex-shrink-0">
                      <HelpCircle className="w-5 h-5" />
                    </span>
                    <span className="font-display text-sm sm:text-base font-bold text-white uppercase tracking-wider">
                      {faq.question}
                    </span>
                  </div>
                  
                  <span className={`text-gold transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </span>
                </button>

                {/* Collapsible Body Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-5 sm:p-6 bg-charcoal-dark/45 border-t border-gold/10 text-white/80 text-xs sm:text-sm font-sans leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
