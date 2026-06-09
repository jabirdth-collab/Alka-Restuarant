import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { REVIEWS } from '../data/restaurantData';

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto scroll every 6 seconds to keep layout lively
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="reviews" className="py-24 bg-charcoal relative overflow-hidden">
      
      {/* Decorative Golden Ambient Lights */}
      <div className="absolute top-[30%] right-[5%] w-72 h-72 bg-gold/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[30%] left-[5%] w-72 h-72 bg-gold-dark/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Module Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-gold font-mono uppercase tracking-[0.25em] text-xs font-semibold mb-2">
            Client Testimonials
          </p>
          <h2 className="font-display text-3xl sm:text-4.5xl font-bold tracking-tight text-white uppercase">
            Loved By Families
          </h2>
          <div className="h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent w-36 mx-auto mt-4 mb-3" />
          <p className="text-white/60 text-sm font-sans">
            Hear from our wonderful guests who celebrated and dined at our venue in Dighwa Dubauli, Bihar.
          </p>
        </div>

        {/* Testimonial Slider Stage */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Accent Giant Quote Mark */}
          <div className="absolute -top-12 -left-4 text-gold/10 pointer-events-none">
            <Quote className="w-24 h-24 stroke-[1.5]" />
          </div>

          <div className="min-h-[260px] md:min-h-[300px] bg-charcoal-light/45 border border-gold/15 p-8 sm:p-12 rounded-3xl backdrop-blur-sm flex flex-col justify-between shadow-2xl relative">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6 flex-grow flex flex-col justify-between"
              >
                <div>
                  
                  {/* Star Ratings */}
                  <div className="flex gap-1 mb-5 text-gold">
                    {Array.from({ length: REVIEWS[currentIndex].rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-white/95 text-base sm:text-lg md:text-xl font-sans leading-relaxed italic font-light tracking-wide">
                    "{REVIEWS[currentIndex].text}"
                  </p>

                </div>

                {/* Reviewer Meta */}
                <div className="flex items-center justify-between border-t border-gold/10 pt-6 mt-8">
                  <div>
                    <h4 className="font-display text-sm sm:text-base font-bold text-white uppercase tracking-wider">
                      {REVIEWS[currentIndex].name}
                    </h4>
                    <p className="text-[10px] text-gold-light/75 font-mono mt-0.5 uppercase tracking-widest">
                      Verified Client • {REVIEWS[currentIndex].date}
                    </p>
                  </div>

                  <span className="text-[11px] font-mono text-white/30 uppercase tracking-[0.2em] hidden sm:block">
                    Review {currentIndex + 1} of {REVIEWS.length}
                  </span>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

          {/* Left / Right Control Buttons */}
          <div className="flex justify-center sm:justify-between items-center gap-4 mt-8 sm:absolute sm:top-1/2 sm:-translate-y-1/2 sm:inset-x-[-70px] sm:mt-0 z-20">
            
            <button
              id="slider-btn-prev"
              onClick={handlePrev}
              className="p-3 rounded-full border border-gold/30 bg-charcoal text-gold hover:text-charcoal-dark hover:bg-gold transition-colors cursor-pointer"
              aria-label="Previous Review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              id="slider-btn-next"
              onClick={handleNext}
              className="p-3 rounded-full border border-gold/30 bg-charcoal text-gold hover:text-charcoal-dark hover:bg-gold transition-colors cursor-pointer"
              aria-label="Next Review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

          </div>

        </div>

        {/* Slide Indicator Dots */}
        <div id="slider-indicator-dots" className="flex justify-center gap-2.5 mt-8">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === i ? 'bg-gold w-6' : 'bg-white/20 w-1.5'
              }`}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
