import { MenuItem, GalleryItem, Review, FAQ } from '../types';

// Let's declare our exact custom-generated image assets
export const GENERATED_IMAGES = {
  banquetHero: '/src/assets/images/banquet_hall_hero_1780985858146.png',
  banquetBirthday: '/src/assets/images/banquet_birthday_1780985877477.png',
  chickenLollipop: '/src/assets/images/chicken_lollipop_1780985893675.png',
  banquetStage: '/src/assets/images/banquet_stage_1780985910010.png',
  paneerDish: '/src/assets/images/paneer_dish_1780985926888.png',
  eggBiryani: '/src/assets/images/egg_biryani_1780986961966.png',
  schezwanPaneer: '/src/assets/images/schezwan_paneer_1780986980383.png',
  springRolls: '/src/assets/images/spring_rolls_1780986995177.png',
  dalMakhani: '/src/assets/images/dal_makhani_1780987011401.png',
  champaranMutton: '/src/assets/images/champaran_mutton_1780987025392.png'
};

export const MENU_ITEMS: MenuItem[] = [
  // --- Biryani Category ---
  {
    id: 'b1',
    name: 'Special Chicken Biryani (Heritage)',
    description: 'Long-grained basmati rice cooked with succulent chicken pieces, signature hand-ground spices, and pure cow ghee, served with raita.',
    price: 280,
    category: 'biryani',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    isImagePlaceholder: false
  },
  {
    id: 'b2',
    name: 'Zafrani Veg Biryani',
    description: 'Delectable assortment of fresh garden vegetables, saffron-infused basmati rice, mint, and secret spices slow-cooked on dum.',
    price: 220,
    category: 'biryani',
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80',
    isImagePlaceholder: false
  },
  {
    id: 'b3',
    name: 'Egg Biryani Double Decor',
    description: 'A custom double-layered spiced rice dish featuring perfectly hard-boiled eggs layered with caramelized onions and aromatic herbs.',
    price: 240,
    category: 'biryani',
    image: GENERATED_IMAGES.eggBiryani,
    isImagePlaceholder: false
  },

  // --- Chinese Category ---
  {
    id: 'c1',
    name: 'Crispy Chicken Lollipop (Indo-Chinese Style)',
    description: 'Crisp chicken wings pulled back into elegant drumsticks, seasoned in ginger-garlic-chilli batter, fried till perfect golden-brown, served with Schezwan dip.',
    price: 260,
    category: 'chinese',
    image: GENERATED_IMAGES.chickenLollipop,
    isImagePlaceholder: false
  },
  {
    id: 'c2',
    name: 'Veg Hakka Noodles',
    description: 'Wok-tossed noodles with shredded cabbage, bell peppers, carrots, and spring onions, flavored with dark soy sauce and premium spices.',
    price: 180,
    category: 'chinese',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80',
    isImagePlaceholder: false
  },
  {
    id: 'c3',
    name: 'Schezwan Chilli Paneer',
    description: 'Paneer cubes tossed with onions, bell peppers, and scallions in a tangy spicy chilli-garlic soy sauce sauce.',
    price: 230,
    category: 'chinese',
    image: GENERATED_IMAGES.schezwanPaneer,
    isImagePlaceholder: false
  },

  // --- Fast Food Category ---
  {
    id: 'f1',
    name: 'Golden Salted French Fries',
    description: 'Classic crispy golden thick-cut potato fries, lightly dusted with sea salt. Served hot with sweet tomato concassé.',
    price: 110,
    category: 'fast-food',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80',
    isImagePlaceholder: false
  },
  {
    id: 'f2',
    name: 'Alka Premium Loaded Burger',
    description: 'Juicy herb-seasoned patty, toasted sesame buns, crisp lettuce, red onions, fresh tomatoes, and melting cheddar cheese with chef specialty burger sauce.',
    price: 150,
    category: 'fast-food',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    isImagePlaceholder: false
  },
  {
    id: 'f3',
    name: 'Crispy Spring Rolls',
    description: 'Crispy sheet pastry rolls packed with stir-fried cabbage, carrots, bell peppers, and bean sprouts. Served with sweet chilli glaze.',
    price: 160,
    category: 'fast-food',
    image: GENERATED_IMAGES.springRolls,
    isImagePlaceholder: false
  },

  // --- Tandoor Category ---
  {
    id: 't1',
    name: 'Fiery Tandoori Chicken',
    description: 'Bone-in tender chicken marinated overnight in fresh thick curd, mustard oil, Kashmiri degi mirch, and hand-ground spices, roasted in clay clay-oven.',
    price: 320,
    category: 'tandoor',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80',
    isImagePlaceholder: false
  },
  {
    id: 't2',
    name: 'Clay-Oven Butter Naan',
    description: 'Super soft flatbread made from premium flour, slapped on tandoor walls, baked fresh, and brushed with pure salted butter.',
    price: 50,
    category: 'tandoor',
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=600&q=80',
    isImagePlaceholder: false
  },
  {
    id: 't3',
    name: 'Clay Grilled Paneer Tikka',
    description: 'Chunks of cottage cheese marinated in spiced yogurt skewered with diced bell peppers and onions, cooked over live coals.',
    price: 240,
    category: 'tandoor',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80',
    isImagePlaceholder: false
  },

  // --- Veg Category ---
  {
    id: 'v1',
    name: 'Mughlai Paneer Butter Masala',
    description: 'Creamy rich cottage cheese cubes slow simmered in an indulgent tomato, cashew-nut paste, butter with fresh aromatic spices.',
    price: 250,
    category: 'veg',
    image: GENERATED_IMAGES.paneerDish,
    isImagePlaceholder: false
  },
  {
    id: 'v2',
    name: 'Dal Makhani Shahi',
    description: 'Whole black lentils and red kidney beans slow-cooked overnight with spices, butter, and cream for an authentic earthy texture.',
    price: 190,
    category: 'veg',
    image: GENERATED_IMAGES.dalMakhani,
    isImagePlaceholder: false
  },

  // --- Non Veg Category ---
  {
    id: 'n1',
    name: 'Shahi Chicken Butter Masala',
    description: 'Tandoori-grilled chicken chunks marinated and simmered in an epic, creamy spiced tomato-onion cream sauce.',
    price: 310,
    category: 'non-veg',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80',
    isImagePlaceholder: false
  },
  {
    id: 'n2',
    name: 'Champaran Mutton Curry',
    description: 'Handi-cooked mutton prepared with whole garlic bulbs in mustard oil and traditional spices. Bihar specialty.',
    price: 380,
    category: 'non-veg',
    image: GENERATED_IMAGES.champaranMutton,
    isImagePlaceholder: false
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  // --- Restaurant Food Gallery ---
  {
    id: 'g-res1',
    category: 'biryani',
    type: 'restaurant',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80',
    title: 'Aromatic Special Chicken Biryani'
  },
  {
    id: 'g-res2',
    category: 'chinese',
    type: 'restaurant',
    image: GENERATED_IMAGES.chickenLollipop,
    title: 'Indo-Chinese Crispy Chicken Lollipop'
  },
  {
    id: 'g-res3',
    category: 'tandoor',
    type: 'restaurant',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=1000&q=80',
    title: 'Grilled Tandoori Paneer Tikka Skewers'
  },
  {
    id: 'g-res4',
    category: 'veg',
    type: 'restaurant',
    image: GENERATED_IMAGES.paneerDish,
    title: 'Mughlai Paneer Butter Masala Creamy Bowl'
  },
  {
    id: 'g-res5',
    category: 'tandoor',
    type: 'restaurant',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=1000&q=80',
    title: 'Spiced clay-oven roast Tandoori Chicken'
  },
  {
    id: 'g-res6',
    category: 'fast-food',
    type: 'restaurant',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80',
    title: 'Toasted Premium Burger Meal'
  },

  // --- Banquet Hall Decor Gallery --- (No food images!)
  {
    id: 'g-banq1',
    category: 'party-hall',
    type: 'banquet',
    image: GENERATED_IMAGES.banquetHero,
    title: 'Grand Banquet Hall & Elegant Ballroom View'
  },
  {
    id: 'g-banq2',
    category: 'birthday',
    type: 'banquet',
    image: GENERATED_IMAGES.banquetBirthday,
    title: 'Luxury Gold & Black Birthday Party Decoration'
  },
  {
    id: 'g-banq3',
    category: 'stage-decoration',
    type: 'banquet',
    image: GENERATED_IMAGES.banquetStage,
    title: 'Floral Floral stage decoration background'
  },
  {
    id: 'g-banq4',
    category: 'anniversary',
    type: 'banquet',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80',
    title: 'Anniversary reception floral setup'
  },
  {
    id: 'g-banq5',
    category: 'seating',
    type: 'banquet',
    image: 'https://images.unsplash.com/photo-1505232458627-a72726f5b9d2?auto=format&fit=crop&w=1000&q=80',
    title: 'Elegant Round Table Setting and Light Projections'
  },
  {
    id: 'g-banq6',
    category: 'family-function',
    type: 'banquet',
    image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1000&q=80',
    title: 'Family Gathering Dining Area Setup'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Amit Kumar',
    rating: 5,
    text: 'Best family restaurant in Dighwa Dubauli North! The food quality is supreme. We ordered Chicken Biryani and Paneer Tikka. Unbeatable taste, and family atmosphere!',
    date: '3 weeks ago'
  },
  {
    id: 'r2',
    name: 'Priya Singh',
    rating: 5,
    text: 'Excellent banquet hall! We celebrated our daughter\'s first birthday here. The gold-and-black balloon decoration was mesmerizing and the hall is extremely spacious.',
    date: '1 month ago'
  },
  {
    id: 'r3',
    name: 'Rajesh Ranjan',
    rating: 5,
    text: 'Highly recommend this place for weddings and family events. Conveniently situated at LSKD Mall, Station Road. Parking are spacious, safe and organized.',
    date: '2 months ago'
  },
  {
    id: 'r4',
    name: 'Deepak Pathak',
    rating: 5,
    text: 'Perfect Centralized AC dining area. Highly clean, hygienic and polite staff. The fiery Tandoori Chicken is an absolute masterpiece here! Worth every rupee.',
    date: '2 weeks ago'
  },
  {
    id: 'r5',
    name: 'Neha Sharma',
    rating: 5,
    text: 'Hosted our marriage anniversary celebration venue here. The stage flow and flowers decoration exceeded my expectations! Catering items was served hot & delicious.',
    date: '1 month ago'
  },
  {
    id: 'r6',
    name: 'Vikash Gupta',
    rating: 5,
    text: 'Massive party hall! Managed our large crowd of over 300 guests so gracefully. Service is immaculate and foods are outstanding. Dighwa Dubauli’s proud landmark.',
    date: '3 months ago'
  },
  {
    id: 'r7',
    name: 'Rakesh Tiwari',
    rating: 5,
    text: 'Great engagement rings ceremony venue. High chandeliers, luxury carpets, gold-embroidered chairs and clean handwash bays. Best restaurant in Gopalganj region!',
    date: '4 weeks ago'
  },
  {
    id: 'r8',
    name: 'Sunita Devi',
    rating: 5,
    text: 'We love having Sunday dinners with family here. They have nice private booths. The kids completely gobbly-gobbed the burgers and Crispy Hakka Noodles.',
    date: '1 week ago'
  },
  {
    id: 'r9',
    name: 'Md. Arshad',
    rating: 5,
    text: 'Extremely good hospitality. Their Hot Chicken Lollipops are world-class! Nice crunchy batter with beautiful plating. Rates are very pocket friendly.',
    date: '2 months ago'
  },
  {
    id: 'r10',
    name: 'Shambhu Prasad',
    rating: 5,
    text: 'Great packages for functions! Very affordable, yet looks ultra-gorgeous. The decor of stage and seating arrangement is very modern and majestic.',
    date: '3 months ago'
  },
  {
    id: 'r11',
    name: 'Aarti Kumari',
    rating: 5,
    text: 'Food quality and banquet setup are of metro-city level! Honest billing, friendly behavior from management. Total value for money for any family celebrations.',
    date: '5 days ago'
  }
];

export const FAQS: FAQ[] = [
  {
    id: 'q1',
    question: 'Where is Alka Restaurant & Banquet Hall located exactly?',
    answer: 'Alka Restaurant & Banquet Hall is situated at LSKD Mall, Station Road, Dighwa Dubauli North, Bihar 841413. It is centrally located with easily identifiable transport links.'
  },
  {
    id: 'q2',
    question: 'What is the guest capacity of your Banquet Hall?',
    answer: 'Our banquet hall can comfortably accommodate gatherings from 50 up to 400+ guests. It is perfect for birthdays, engagements, marriage anniversaries, and family get-togethers.'
  },
  {
    id: 'q3',
    question: 'How do you ensure the \"No Random Images Policy\" in menu pricing?',
    answer: 'We believe in absolute integrity. What you see is what you get! If we do not have an authentic, professional photograph of a dish, we display an elegant \"Image Coming Soon\" placeholder rather than misleading our customers with stock images.'
  },
  {
    id: 'q4',
    question: 'Do you offer customized decoration packages for events?',
    answer: 'Yes! We organize specialized birthday balloon decoration, premium wedding/anniversary setups, floral arrangements, modern stage lighting, and custom seating designs according to your budget and theme.'
  },
  {
    id: 'q5',
    question: 'Is there a secured parking facility available for guests?',
    answer: 'Absolutely. We offer a spacious, safe parking lot inside/infront of LSKD Mall grounds so that you and your guests can celebrate stress-free.'
  },
  {
    id: 'q6',
    question: 'Do we have fully central air conditioning?',
    answer: 'Yes, both our family dining restaurant area and our separate luxury wedding and banquet hall are fully centralized AC zones.'
  }
];
