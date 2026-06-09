import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import InfoBanners from './components/InfoBanners';
import Menu from './components/Menu';
import GallerySection from './components/GallerySection';
import BookingForm from './components/BookingForm';
import Reviews from './components/Reviews';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { CartItem, MenuItem } from './types';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Load cart from client-side local storage if present
  useEffect(() => {
    const savedCart = localStorage.getItem('alka_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (err) {
        console.error('Failed to parse cart items:', err);
      }
    }
  }, []);

  // Save cart changes to local storage
  const saveCartToLocalStorage = (items: CartItem[]) => {
    setCartItems(items);
    localStorage.setItem('alka_cart', JSON.stringify(items));
  };

  // Add Item to Gourmet Basket
  const handleAddToCart = (item: MenuItem, qty: number) => {
    const existingIndex = cartItems.findIndex((cart) => cart.menuItem.id === item.id);
    let updatedCart: CartItem[] = [];

    if (existingIndex > -1) {
      updatedCart = [...cartItems];
      updatedCart[existingIndex].quantity += qty;
    } else {
      updatedCart = [...cartItems, { menuItem: item, quantity: qty }];
    }

    saveCartToLocalStorage(updatedCart);
    setIsCartOpen(true); // Open drawer automatically on addition to give rich visual feedback
  };

  // Update item counts in basket
  const handleUpdateQuantity = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    const updated = cartItems.map((item) =>
      item.menuItem.id === itemId ? { ...item, quantity: newQty } : item
    );
    saveCartToLocalStorage(updated);
  };

  // Remove individual items from basket
  const handleRemoveItem = (itemId: string) => {
    const updated = cartItems.filter((item) => item.menuItem.id !== itemId);
    saveCartToLocalStorage(updated);
  };

  // Smooth Navigation Trigger
  const handleScrollToSection = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      const navbarHeight = 76; // Adjust for sticky header overlap offset
      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(sectionId);
    }
  };

  // Setup Scroll-Spy to high-light links dynamically as user scrolls down
  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = [
        'home',
        'about',
        'restaurant-info',
        'banquet-info',
        'gallery',
        'menu',
        'reviews',
        'contact',
      ];
      
      const scrollPosition = window.scrollY + 180; // Offset bias

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy);
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="bg-charcoal-dark min-h-screen text-white font-sans selection:bg-gold selection:text-charcoal-dark">
      
      {/* Premium Sticky Header */}
      <Header
        cartCount={totalCartCount}
        onCartToggle={() => setIsCartOpen(!isCartOpen)}
        activeSection={activeSection}
        onNavigate={handleScrollToSection}
      />

      <main id="main-content">
        
        {/* Luxury Hero Banner */}
        <Hero onScrollToSection={handleScrollToSection} />

        {/* Brand Description & Why Choose Us badges */}
        <About />

        {/* Detailed Description categories: Family restaurant and Banquet hall capacity */}
        <InfoBanners />

        {/* Segmented Menus Gallery with precise validation counters */}
        <Menu onAddToCart={handleAddToCart} />

        {/* Clean visual Galleries (guaranteed zero mixed content!) */}
        <GallerySection />

        {/* Event Reservation Desk */}
        <BookingForm />

        {/* Slider feedback displays */}
        <Reviews />

        {/* Frequently Asked Clarifications Accordion */}
        <FAQSection />

        {/* Coordinates grid and map frame */}
        <ContactSection />

      </main>

      {/* Cart Slider Drawer Panel */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      {/* Center Aligned Footer */}
      <Footer onNavigate={handleScrollToSection} />

    </div>
  );
}
