import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Plus, Minus, Send, Check } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, newQty: number) => void;
  onRemoveItem: (itemId: string) => void;
}

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [receiveType, setReceiveType] = useState<'takeaway' | 'dine-in' | 'delivery'>('dine-in');
  const [orderExtra, setOrderExtra] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.menuItem.price * item.quantity, 0);

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      alert('Please enter your name and phone number to place the order.');
      return;
    }

    // Format WhatsApp receipt
    const header = `━━━━━━━━━━━━━━\n🏆 ALKA RESTAURANT & BANQUET HALL\n📋 CUSTOMER FOOD ORDER\n━━━━━━━━━━━━━━`;
    const details = `👤 Name: ${customerName}\n📞 Phone: ${customerPhone}\n📦 Type: ${receiveType.toUpperCase()}`;
    
    let itemsList = `🍽️ ORDERED ITEMS:`;
    cartItems.forEach((item, index) => {
      itemsList += `\n ${index + 1}. ${item.menuItem.name} (x${item.quantity}) - ₹${item.menuItem.price * item.quantity}`;
    });

    const totalStr = `━━━━━━━━━━━━━━\n💰 SUBTOTAL: ₹${subtotal}\n💵 GRAND TOTAL: ₹${subtotal}\n━━━━━━━━━━━━━━`;
    const note = orderExtra ? `📝 Special Note: ${orderExtra}\n` : '';
    const footer = `Please prepare my food order.\n━━━━━━━━━━━━━━`;

    const fullMessage = `${header}\n\n${details}\n\n${itemsList}\n\n${note}${totalStr}\n\n${footer}`;
    
    // Open in WhatsApp
    const encodedMessage = encodeURIComponent(fullMessage);
    const whatsappUrl = `https://wa.me/918252250914?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');

    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
    }, 4000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay background */}
          <motion.div
            id="cart-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-50 transition-opacity"
          />

          {/* Drawer Panel */}
          <motion.div
            id="cart-drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-charcoal-dark border-l border-gold/20 shadow-2xl z-50 flex flex-col h-full"
          >
            
            {/* Header */}
            <div className="p-6 border-b border-gold/15 flex items-center justify-between bg-charcoal">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-gold" />
                <h2 className="font-display text-lg font-bold text-white tracking-wider uppercase">
                  Your Dining Basket
                </h2>
              </div>
              <button
                id="close-cart-btn"
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-charcoal-light text-white/70 hover:text-gold transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content list */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-[50vh] flex flex-col items-center justify-center p-6 text-center">
                  <ShoppingBag className="w-16 h-16 text-white/15 mb-4 animate-bounce" />
                  <p className="font-display text-base font-semibold text-white/50 uppercase tracking-widest">
                    Basket is empty
                  </p>
                  <p className="text-xs text-white/40 mt-1 max-w-xs font-sans">
                    Browse our multi-cuisine menu and add delicious items to begin your fine order!
                  </p>
                  <button
                    id="back-to-menu-btn"
                    onClick={onClose}
                    className="mt-6 px-5 py-2.5 rounded-full bg-gold/10 border border-gold/45 text-gold font-sans text-xs font-bold uppercase tracking-wider hover:bg-gold hover:text-charcoal-dark transition-colors cursor-pointer"
                  >
                    Start Selection
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.menuItem.id}
                      id={`cart-row-${item.menuItem.id}`}
                      className="flex gap-4 p-4 rounded-xl border border-gold/10 bg-charcoal/45 items-center"
                    >
                      {/* Food thumbnail placeholder or image */}
                      <div className="w-16 h-16 rounded-lg bg-charcoal-light flex-shrink-0 overflow-hidden border border-gold/10">
                        {item.menuItem.image ? (
                          <img
                            src={item.menuItem.image}
                            alt={item.menuItem.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[9px] font-mono font-bold text-gold-light/60 uppercase text-center p-1 leading-tight bg-charcoal-dark">
                            Coming Soon
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-grow">
                        <h4 className="text-xs sm:text-sm font-display font-medium text-white tracking-wide uppercase line-clamp-1">
                          {item.menuItem.name}
                        </h4>
                        <p className="text-xs text-gold-light/90 font-mono font-bold mt-1">
                          ₹{item.menuItem.price * item.quantity}
                        </p>
                        
                        {/* Adjust qty bar */}
                        <div className="flex items-center gap-1.5 mt-2">
                          <button
                            id={`drawer-dec-${item.menuItem.id}`}
                            onClick={() => onUpdateQuantity(item.menuItem.id, item.quantity - 1)}
                            className="p-1 rounded-full bg-charcoal-light text-white/70 hover:text-gold hover:bg-gold/10 transition-colors border border-white/5 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold text-white font-mono">
                            {item.quantity}
                          </span>
                          <button
                            id={`drawer-inc-${item.menuItem.id}`}
                            onClick={() => onUpdateQuantity(item.menuItem.id, item.quantity + 1)}
                            className="p-1 rounded-full bg-charcoal-light text-white/70 hover:text-gold hover:bg-gold/10 transition-colors border border-white/5 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {/* Remove button */}
                      <button
                        id={`remove-cart-item-${item.menuItem.id}`}
                        onClick={() => onRemoveItem(item.menuItem.id)}
                        className="text-white/30 hover:text-red-500 font-mono text-xs cursor-pointer p-2 transition-colors uppercase font-bold"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Form with Checkout */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-gold/15 bg-charcoal">
                
                <form id="drawer-checkout-form" onSubmit={handleCheckout} className="space-y-4 mb-5">
                  <p className="text-gold text-[10px] uppercase font-mono tracking-wider font-semibold">
                    Delivery/Dine-In Details
                  </p>
                  
                  {/* Name Input */}
                  <div>
                    <input
                      id="cart-customer-name"
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-charcoal-dark border border-gold/20 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-gold placeholder:text-white/30"
                    />
                  </div>

                  {/* Phone Input */}
                  <div>
                    <input
                      id="cart-customer-phone"
                      type="tel"
                      required
                      placeholder="Your WhatsApp/Call Number"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-charcoal-dark border border-gold/20 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-gold placeholder:text-white/30"
                    />
                  </div>

                  {/* Receive Options */}
                  <div className="grid grid-cols-3 gap-2">
                    {(['dine-in', 'takeaway', 'delivery'] as const).map((type) => (
                      <button
                        key={type}
                        id={`order-type-${type}`}
                        type="button"
                        onClick={() => setReceiveType(type)}
                        className={`py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer border ${
                          receiveType === type
                            ? 'bg-gold text-charcoal-dark border-gold'
                            : 'bg-charcoal-dark border-white/10 text-white/70 hover:text-white hover:border-gold/30'
                        }`}
                      >
                        {type.replace('-', ' ')}
                      </button>
                    ))}
                  </div>

                  {/* Extra Requirement */}
                  <div>
                    <input
                      id="cart-extra-note"
                      type="text"
                      placeholder="Extra requests: Spice level, etc."
                      value={orderExtra}
                      onChange={(e) => setOrderExtra(e.target.value)}
                      className="w-full bg-charcoal-dark border border-gold/20 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-gold placeholder:text-white/30"
                    />
                  </div>
                </form>

                {/* Subtotal Label */}
                <div className="flex justify-between items-center mb-5 font-mono text-xs sm:text-sm">
                  <span className="text-white/60 font-sans uppercase tracking-wider">Subtotal:</span>
                  <span className="text-gold-light font-bold text-lg">₹{subtotal}</span>
                </div>

                {/* Complete Order CTA */}
                <button
                  id="checkout-submit-btn"
                  onClick={handleCheckout}
                  disabled={cartItems.length === 0}
                  className="w-full py-4 rounded-full bg-gradient-to-r from-gold-dark to-gold text-charcoal-dark font-extrabold uppercase text-xs tracking-wider flex items-center justify-center gap-2 hover:scale-[1.02] shadow-lg shadow-gold/15 transition-transform disabled:opacity-50 cursor-pointer"
                >
                  {isSuccess ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Order Transmitted!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Check Out &amp; Order on WhatsApp</span>
                    </>
                  )}
                </button>
              </div>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
