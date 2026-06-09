import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, Sparkles, Utensils } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { GalleryItem } from '../types';

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState<'restaurant' | 'banquet'>('banquet'); // Defaults to beautiful banquet venue view
  
  // Sub-filters
  const [restaurantFilter, setRestaurantFilter] = useState<string>('all');
  const [banquetFilter, setBanquetFilter] = useState<string>('all');

  // Modal ZOOM viewer states
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  // Filters setup
  const restaurantCategories = [
    { label: 'All Culinary', value: 'all' },
    { label: 'Biryani', value: 'biryani' },
    { label: 'Chinese', value: 'chinese' },
    { label: 'Fast Food', value: 'fast-food' },
    { label: 'Tandoor', value: 'tandoor' },
    { label: 'Main Veg Course', value: 'veg' },
  ];

  const banquetCategories = [
    { label: 'All Decors', value: 'all' },
    { label: 'Birthdays', value: 'birthday' },
    { label: 'Anniversaries', value: 'anniversary' },
    { label: 'Family Stages', value: 'stage-decoration' },
    { label: 'Table Setup', value: 'seating' },
    { label: 'Grand Halls', value: 'party-hall' },
  ];

  // Strictly segregate items based on top-level Active Tab first
  const currentLevelItems = GALLERY_ITEMS.filter((item) => item.type === activeTab);

  // Then apply subcategory filters
  const displayedItems = currentLevelItems.filter((item) => {
    if (activeTab === 'restaurant') {
      return restaurantFilter === 'all' ? true : item.category === restaurantFilter;
    } else {
      let mappedCat = item.category;
      if (banquetFilter === 'stage-decoration') {
        return item.category === 'stage-decoration' || item.category === 'family-function';
      }
      return banquetFilter === 'all' ? true : item.category === banquetFilter;
    }
  });

  return (
    <section id="gallery" className="py-24 bg-charcoal relative">
      
      {/* Decorative Golden Ambient Lights */}
      <div className="absolute top-[10%] left-[5%] w-72 h-72 bg-gold/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-72 h-72 bg-gold-dark/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-gold font-mono uppercase tracking-[0.25em] text-xs font-semibold mb-2">
            Visual Showroom
          </p>
          <h2 className="font-display text-3xl sm:text-4.5xl font-bold tracking-tight text-white uppercase">
            Explore Alka Gallery
          </h2>
          <div className="h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent w-36 mx-auto mt-4 mb-3" />
          <p className="text-white/60 text-sm font-sans">
            Admire our curated fine food plates and luxury events layout. High-class spaces made strictly for family memories.
          </p>
        </div>

        {/* TOP LEVEL SEGREGATION TABS (Guarantees zero food mixed in banquets) */}
        <div id="gallery-primary-tabs" className="grid grid-cols-2 max-w-lg mx-auto bg-charcoal-dark border border-gold/15 rounded-full p-1.5 mb-10 overflow-hidden">
          
          <button
            id="tab-view-banquets"
            onClick={() => {
              setActiveTab('banquet');
              setBanquetFilter('all');
            }}
            className={`py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'banquet'
                ? 'bg-gradient-to-r from-gold-dark to-gold text-charcoal-dark shadow-md'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>🏆 Banquet Hall Gallery</span>
          </button>

          <button
            id="tab-view-restaurant"
            onClick={() => {
              setActiveTab('restaurant');
              setRestaurantFilter('all');
            }}
            className={`py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'restaurant'
                ? 'bg-gradient-to-r from-gold-dark to-gold text-charcoal-dark shadow-md'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span>🍽️ Restaurant Gallery</span>
          </button>

        </div>

        {/* SUBCATEGORY FILTER CHIP BAR */}
        <div id="gallery-subcategory-chips" className="flex flex-wrap justify-center gap-2 mb-12 max-w-3xl mx-auto">
          {activeTab === 'restaurant' ? (
            restaurantCategories.map((cat) => (
              <button
                key={cat.value}
                id={`subcat-res-${cat.value}`}
                onClick={() => setRestaurantFilter(cat.value)}
                className={`py-2 px-4 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer border ${
                  restaurantFilter === cat.value
                    ? 'bg-gold/10 text-gold border-gold/60 font-bold'
                    : 'bg-charcoal-dark/50 text-white/50 border-white/5 hover:border-gold/20 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))
          ) : (
            banquetCategories.map((cat) => (
              <button
                key={cat.value}
                id={`subcat-banq-${cat.value}`}
                onClick={() => setBanquetFilter(cat.value)}
                className={`py-2 px-4 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer border ${
                  banquetFilter === cat.value
                    ? 'bg-gold/10 text-gold border-gold/60 font-bold'
                    : 'bg-charcoal-dark/50 text-white/50 border-white/5 hover:border-gold/20 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))
          )}
        </div>

        {/* GALLERY ITEMS GRID */}
        <motion.div
          id="gallery-items-grid"
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {displayedItems.map((item) => (
              <motion.div
                key={item.id}
                id={`grid-item-${item.id}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-gold/10 bg-charcoal-light cursor-pointer shadow-lg hover:border-gold/40 hover:shadow-gold/5 transition-all duration-300"
                onClick={() => setSelectedImage(item)}
              >
                {/* Background image */}
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Dark Hover overlay showing detail */}
                <div className="absolute inset-x-0 bottom-0 top-[40%] bg-gradient-to-t from-black via-black/75 to-transparent flex flex-col justify-end p-6 select-none opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300">
                  <span className="text-gold uppercase font-mono text-[9px] font-bold tracking-widest bg-gold/10 border border-gold/30 rounded-full py-0.5 px-2.5 w-max mb-2">
                    {item.category.replace('-', ' ')}
                  </span>
                  
                  <h4 className="font-display text-sm sm:text-base font-bold text-white tracking-widest uppercase">
                    {item.title}
                  </h4>
                  
                  <p className="text-[10px] text-white/40 font-mono mt-1 uppercase tracking-wider flex items-center gap-1">
                    <Maximize2 className="w-3 h-3 text-gold" />
                    <span>Click to Zoom Capture</span>
                  </p>
                </div>

                {/* Micro zoom icon trigger */}
                <span className="absolute top-4 right-4 p-2.5 rounded-full bg-charcoal-dark/70 text-gold-light opacity-95 group-hover:bg-gold group-hover:text-charcoal-dark transition-colors duration-200">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State fallback */}
        {displayedItems.length === 0 && (
          <div className="text-center py-20 border border-gold/10 rounded-2xl bg-charcoal-dark/30 mt-6 md:p-12">
            <p className="font-display font-semibold text-white/50 uppercase tracking-widest mb-1 text-sm">
              No matching assets
            </p>
            <p className="text-xs text-white/40 max-w-xs mx-auto">
              Our decorators and photographers are currently updating the files for this specific category tags! Refer back soon.
            </p>
          </div>
        )}

      </div>

      {/* FULLSCREEN PHOTO PORTRAIT MODAL VIEWER */}
      <AnimatePresence>
        {selectedImage && (
          <div
            id="fullscreen-gallery-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
          >
            {/* Close Overlay Trigger */}
            <div className="absolute inset-0" onClick={() => setSelectedImage(null)} />
            
            {/* Close Button UI */}
            <button
              id="close-zoom-modal"
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-2 rounded-full border border-white/20 bg-black/50 text-white/80 hover:text-gold hover:border-gold cursor-pointer z-50 transition-colors"
              aria-label="Close image zoom"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Picture Slate */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative max-w-4xl w-full flex flex-col pointer-events-auto bg-charcoal rounded-2xl border border-gold/20 overflow-hidden"
            >
              <div className="h-[60vh] md:h-[70vh] bg-black">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mx-auto"
                />
              </div>

              {/* Detail Plate */}
              <div className="p-6 bg-charcoal border-t border-gold/20 select-none">
                <span className="text-gold uppercase font-mono text-[9px] font-extrabold tracking-widest bg-gold/10 border border-gold/25 rounded-md px-2.5 py-1 mb-2.5 inline-block">
                  {selectedImage.category.replace('-', ' ')}
                </span>
                <h3 className="font-display text-base sm:text-lg font-bold text-white tracking-widest uppercase mb-1">
                  {selectedImage.title}
                </h3>
                <p className="text-xs text-white/50 font-sans tracking-wide">
                  Alka Banquet &amp; Multi-cuisine Restaurant • LSKD Mall, Station Road, Dubauli
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
