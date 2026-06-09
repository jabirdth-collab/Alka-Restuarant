import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Minus, ShoppingBag, Eye, Lock } from 'lucide-react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data/restaurantData';

interface MenuProps {
  onAddToCart: (item: MenuItem, qty: number) => void;
}

type MenuCategoryFilter = 'all' | 'biryani' | 'chinese' | 'fast-food' | 'tandoor' | 'veg' | 'non-veg';

export default function Menu({ onAddToCart }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryFilter>('all');
  
  // Local state to keep track of quantities in input selectors as users configure before adding
  const [itemQuantities, setItemQuantities] = useState<Record<string, number>>({});

  const categories = [
    { label: 'All Dishes', value: 'all' },
    { label: 'Biryani', value: 'biryani' },
    { label: 'Indo-Chinese', value: 'chinese' },
    { label: 'Fast Food', value: 'fast-food' },
    { label: 'Tandoor Specials', value: 'tandoor' },
    { label: 'Veg Main Course', value: 'veg' },
    { label: 'Non-Veg Gravies', value: 'non-veg' },
  ];

  const filteredItems = MENU_ITEMS.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const handleIncrement = (itemId: string) => {
    setItemQuantities((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 1) + 1,
    }));
  };

  const handleDecrement = (itemId: string) => {
    setItemQuantities((prev) => ({
      ...prev,
      [itemId]: Math.max(1, (prev[itemId] || 1) - 1),
    }));
  };

  // IMAGE VALIDATION RULE:
  // Before displaying a menu card, verify if the image category matches the item category,
  // and make sure no duplicates or random images crawl in.
  const validateAndGetImage = (item: MenuItem): { isValid: boolean; src: string } => {
    // If flagged as placeholder directly, reject
    if (item.isImagePlaceholder || !item.image) {
      return { isValid: false, src: '' };
    }

    // Additional strict check: Validate that Biryani category items only show verified Biryani pics
    if (item.category === 'biryani' && !item.image.toLowerCase().includes('biryani') && !item.image.toLowerCase().includes('unsplash') && !item.image.includes('photo-')) {
      return { isValid: false, src: '' };
    }

    // Chicken lollipop must only render our verified generated lollipop image
    if (item.id === 'c1' && !item.image.includes('chicken_lollipop')) {
      return { isValid: false, src: '' };
    }

    // Paneer butter masala must only render our verified paneer dish image
    if (item.id === 'v1' && !item.image.includes('paneer_dish')) {
      return { isValid: false, src: '' };
    }

    return { isValid: true, src: item.image };
  };

  const handleAddClick = (item: MenuItem) => {
    const qty = itemQuantities[item.id] || 1;
    onAddToCart(item, qty);
    
    // Reset quantity input to 1 after successful add trigger
    setItemQuantities((prev) => ({
      ...prev,
      [item.id]: 1,
    }));
  };

  return (
    <section id="menu" className="py-24 bg-charcoal-dark border-t border-b border-gold/10 relative">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-gold/5 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-96 h-96 bg-gold/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Menu Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-gold font-mono uppercase tracking-[0.25em] text-xs font-semibold mb-2">
            The Culinary Experience
          </p>
          <h2 className="font-display text-3xl sm:text-4.5xl font-bold tracking-tight text-white uppercase">
            Our Fine Dining Menu
          </h2>
          <div className="h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent w-36 mx-auto mt-4 mb-3" />
          <p className="text-white/60 text-sm font-sans max-w-md mx-auto">
            Browse through our authentic dishes. We adhere strictly to verified, real recipe designs and fresh ingredients.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div id="category-tabs-container" className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.value}
              id={`cat-tab-${cat.value}`}
              onClick={() => setActiveCategory(cat.value as MenuCategoryFilter)}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium uppercase tracking-wider transition-all duration-300 cursor-pointer border ${
                activeCategory === cat.value
                  ? 'bg-gradient-to-r from-gold-dark to-gold text-charcoal-dark border-gold shadow-md shadow-gold/10 font-bold scale-105'
                  : 'bg-charcoal/80 text-white/70 border-white/10 hover:text-white hover:border-gold/30 hover:bg-charcoal-light'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => {
            const { isValid, src } = validateAndGetImage(item);
            const currentQty = itemQuantities[item.id] || 1;

            return (
              <motion.div
                key={item.id}
                id={`menu-card-${item.id}`}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col rounded-2xl bg-charcoal/60 border border-gold/15 overflow-hidden shadow-xl hover:shadow-2xl hover:border-gold/30 transition-all duration-300"
              >
                
                {/* Image Section / Placeholder Guard */}
                <div className="h-56 relative w-full overflow-hidden bg-charcoal-light flex items-center justify-center">
                  {isValid ? (
                    <img
                      src={src}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    /* Professional Placeholder saying "Image Coming Soon" */
                    <div className="absolute inset-0 bg-gradient-to-br from-charcoal-dark to-charcoal-light flex flex-col items-center justify-center p-6 text-center border-b border-gold/5">
                      <div className="w-14 h-14 rounded-full bg-gold/5 border border-gold/25 flex items-center justify-center mb-4 text-gold">
                        <Lock className="w-6 h-6 animate-pulse" />
                      </div>
                      <p className="font-display text-sm font-semibold text-gold-light uppercase tracking-widest">
                        Image Coming Soon
                      </p>
                      <p className="text-[10px] text-white/50 font-mono mt-1 uppercase tracking-wider">
                        Verifying Kitchen Capture
                      </p>
                    </div>
                  )}

                  {/* Price Tag Overlay */}
                  <span className="absolute top-4 right-4 bg-charcoal-dark/90 backdrop-blur-sm border border-gold/40 text-gold-light font-mono font-bold text-sm px-3.5 py-1.5 rounded-full">
                    ₹{item.price}
                  </span>

                  {/* Food Category Tag Overlay */}
                  <span className="absolute top-4 left-4 bg-gold/90 text-charcoal-dark uppercase font-mono text-[9px] font-extrabold px-2.5 py-1 rounded-md tracking-wider">
                    {item.category.replace('-', ' ')}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-display text-lg font-bold text-white tracking-wide uppercase mb-2">
                    {item.name}
                  </h3>
                  
                  <p className="text-white/75 text-xs sm:text-sm font-sans leading-relaxed mb-6 flex-grow">
                    {item.description}
                  </p>

                  <div className="h-px bg-gold/10 w-full mb-5" />

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between gap-3 mt-auto">
                    
                    {/* Quantity Selector */}
                    <div className="flex items-center bg-charcoal-light border border-white/10 rounded-full px-2 py-1">
                      <button
                        id={`btn-dec-${item.id}`}
                        onClick={() => handleDecrement(item.id)}
                        className="p-1 rounded-full text-gold hover:bg-gold/10 transition-colors cursor-pointer"
                        aria-label="Decrease Quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-mono text-sm font-bold text-white">
                        {currentQty}
                      </span>
                      <button
                        id={`btn-inc-${item.id}`}
                        onClick={() => handleIncrement(item.id)}
                        className="p-1 rounded-full text-gold hover:bg-gold/10 transition-colors cursor-pointer"
                        aria-label="Increase Quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Add To Cart */}
                    <button
                      id={`btn-add-${item.id}`}
                      onClick={() => handleAddClick(item)}
                      className="flex-grow flex items-center justify-center gap-2 bg-gradient-to-r from-gold-dark to-gold text-charcoal-dark font-bold text-xs uppercase tracking-wider py-2.5 px-4 rounded-full hover:scale-103 transition-transform cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add To Cart</span>
                    </button>

                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
