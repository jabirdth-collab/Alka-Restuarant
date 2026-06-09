export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'biryani' | 'chinese' | 'fast-food' | 'tandoor' | 'veg' | 'non-veg';
  image: string; // URL or local path
  isImagePlaceholder: boolean; // True if it uses the professional "Image Coming Soon" placeholder
}

export interface GalleryItem {
  id: string;
  category: 'biryani' | 'chinese' | 'fast-food' | 'tandoor' | 'veg' | 'non-veg' | 'birthday' | 'anniversary' | 'family-function' | 'stage-decoration' | 'party-hall' | 'seating';
  type: 'restaurant' | 'banquet'; // strictly segmented
  image: string;
  title: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface BookingData {
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guests: string;
  requirements: string;
}
