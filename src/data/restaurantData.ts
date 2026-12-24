export type MenuCategoryId =
  | 'englisholla-veg-starters'
  | 'telugolla-non-veg-starters'
  | 'telugu-inti-vantakalu-combos'
  | 'shakaharam-kuralu';

export type DietaryType = 'veg' | 'non-veg' | 'both';

export interface MenuCategory {
  id: MenuCategoryId;
  name: string;
  shortLabel: string;
}

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  category: MenuCategoryId;
  dietary: DietaryType;
}

export type GalleryCategoryId =
  | 'all'
  | 'exterior'
  | 'outdoor'
  | 'indoor'
  | 'food'
  | 'bar'
  | 'entertainment';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategoryId, 'all'>;
  categoryLabel: string;
  featured?: boolean;
  aspectClass?: string;
}

export const RESTAURANT_INFO = {
  name: 'Urban Mayabazar',
  fullName: 'Urban Mayabazar – Family Bar & Kitchen',
  teluguName: 'మాయాబజార్',
  teluguTagline: 'ప్రతి రుచికి ఒక కథ',
  address:
    'Near Sagar X Road, beside Alekhya Towers, Sai Nagar, L.B. Nagar, Bairamalguda, Hyderabad, Telangana – 500079.',
  shortLocation: 'Sagar X Road · L.B. Nagar, Hyderabad',
  phoneDisplay: '+91 96096 02929',
  phoneHref: 'tel:+919609602929',
  whatsappNumber: '919609602929',
  website: 'urbanmayabazar.com',
  websiteUrl: 'https://urbanmayabazar.com',
  instagramHandle: '@mayabazar_hyd',
  instagramUrl: 'https://www.instagram.com/mayabazar_hyd/',
  googleRating: '4.5',
  googleReviewCount: '4,854',
  googleMapsDestination:
    'Urban Mayabazar – Family Bar & Kitchen, Sagar X Road, L.B. Nagar, Hyderabad',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Urban+Mayabazar+Family+Bar+and+Kitchen+Sagar+X+Road+LB+Nagar+Hyderabad',
  googleMapsReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Urban+Mayabazar+Family+Bar+and+Kitchen+Sagar+X+Road+LB+Nagar+Hyderabad',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Urban+Mayabazar+Family+Bar+and+Kitchen,+Sagar+X+Road,+L.B.+Nagar,+Hyderabad&output=embed',
  categoryLabel: 'Bar and Restaurant',
  hoursShort: '11:00 AM – 12:00 AM',
  hoursNote: 'Holiday hours may vary. Please contact us to confirm availability.',
  services: ['Dine-in', 'Takeaway', 'No-contact delivery', 'LGBTQ+ friendly'],
  footerTagline:
    'Urban Mayabazar – Bringing People Together Through Food, Flavour & Experiences.',
} as const;

export const OPENING_HOURS = [
  {day: 'Monday', hours: '11 AM to 12 AM'},
  {day: 'Tuesday', hours: '11 AM to 12 AM'},
  {day: 'Wednesday', hours: '11 AM to 12 AM'},
  {day: 'Thursday', hours: '11 AM to 12 AM'},
  {day: 'Friday', hours: '11 AM to 12 AM'},
  {day: 'Saturday', hours: '11 AM to 12 AM'},
  {day: 'Sunday', hours: '11 AM to 12 AM'},
] as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'englisholla-veg-starters',
    name: 'ENGLISHOLLA VEG STARTERS',
    shortLabel: 'Veg Starters',
  },
  {
    id: 'telugolla-non-veg-starters',
    name: 'TELUGOLLA NON-VEG STARTERS',
    shortLabel: 'Non-Veg Starters',
  },
  {
    id: 'telugu-inti-vantakalu-combos',
    name: 'TELUGU INTI VANTAKALU / COMBOS',
    shortLabel: 'Inti Vantakalu',
  },
  {
    id: 'shakaharam-kuralu',
    name: 'SHAKAHARAM KURALU',
    shortLabel: 'Kuralu',
  },
];

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // ENGLISHOLLA VEG STARTERS
  {id: 'veg-1', name: 'Crispy Cheesy Okra', price: '₹299', category: 'englisholla-veg-starters', dietary: 'veg'},
  {id: 'veg-2', name: 'Jalapeno Cheese Fritters', price: '₹239', category: 'englisholla-veg-starters', dietary: 'veg'},
  {id: 'veg-3', name: 'French Fries (Salted / Peri Peri / Boston)', price: '₹189 / ₹229', category: 'englisholla-veg-starters', dietary: 'veg'},
  {id: 'veg-4', name: 'Chilly Cheese Garlic Toast', price: '₹219', category: 'englisholla-veg-starters', dietary: 'veg'},
  {id: 'veg-5', name: 'Veg Bruschetta', price: '₹239', category: 'englisholla-veg-starters', dietary: 'veg'},
  {id: 'veg-6', name: 'Natu Natu Nachos', price: '₹189', category: 'englisholla-veg-starters', dietary: 'veg'},
  {id: 'veg-7', name: 'Mexican Nachos (Veg / Chicken)', price: '₹189 / ₹229', category: 'englisholla-veg-starters', dietary: 'both'},
  {id: 'veg-8', name: 'Ghee Roasted Cashew Nut', price: '₹239', category: 'englisholla-veg-starters', dietary: 'veg'},

  // TELUGOLLA NON-VEG STARTERS
  {id: 'nv-1', name: 'Gunturu Karam Kodi', price: '₹359', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},
  {id: 'nv-2', name: 'Karvepaku Kodi Ghee Roast', price: '₹359', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},
  {id: 'nv-3', name: 'Bangla Kodi Vepudu', price: '₹369', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},
  {id: 'nv-4', name: 'Karimnagar Kodi Wings', price: '₹349', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},
  {id: 'nv-5', name: 'KGF Chicken Pakodi', price: '₹349', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},
  {id: 'nv-6', name: 'Chettinadu Chicken Vepudu', price: '₹349', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},
  {id: 'nv-7', name: 'American Chilly Chicken', price: '₹369', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},
  {id: 'nv-8', name: 'Ulavacharu Chicken Lollipop', price: '₹369', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},
  {id: 'nv-9', name: 'Tenali Teriyaki Chicken', price: '₹369', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},
  {id: 'nv-10', name: 'Gudivada Guddu Vepudu', price: '₹309', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},
  {id: 'nv-11', name: 'Jeedipappu Royyala Vepudu', price: '₹459', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},
  {id: 'nv-12', name: 'Singarayakonda Royyala Vepudu', price: '₹459', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},
  {id: 'nv-13', name: 'Rajugari Chepa Vepudu', price: '₹399', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},
  {id: 'nv-14', name: 'Nellore Chepala Vepudu', price: '₹429', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},
  {id: 'nv-15', name: 'Golinchina Mamsam', price: '₹439', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},
  {id: 'nv-16', name: 'Gongura Boti Fry', price: '₹349', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},
  {id: 'nv-17', name: 'Vetapalem Vetamamsam Vepudu', price: '₹439', category: 'telugolla-non-veg-starters', dietary: 'non-veg'},

  // TELUGU INTI VANTAKALU / COMBOS
  {id: 'combo-1', name: 'Avakaya Pachadi Muddha', price: '₹259', category: 'telugu-inti-vantakalu-combos', dietary: 'veg'},
  {id: 'combo-2', name: 'Gundamma Gongura Muddha', price: '₹269', category: 'telugu-inti-vantakalu-combos', dietary: 'veg'},
  {id: 'combo-3', name: 'Pappuannam Vankaya Pachi Pulusu', price: '₹289', category: 'telugu-inti-vantakalu-combos', dietary: 'veg'},
  {id: 'combo-4', name: 'Ragi Sangati Gutti Vankaya', price: '₹319', category: 'telugu-inti-vantakalu-combos', dietary: 'veg'},
  {id: 'combo-5', name: 'Ragi Sangati / Kodi Sangati', price: '₹179 / ₹289', category: 'telugu-inti-vantakalu-combos', dietary: 'both'},
  {id: 'combo-6', name: 'Ragi Sangati Natu Kodi', price: '₹459', category: 'telugu-inti-vantakalu-combos', dietary: 'non-veg'},
  {id: 'combo-7', name: 'Pappu Charu Chicken Rice', price: '₹319', category: 'telugu-inti-vantakalu-combos', dietary: 'non-veg'},
  {id: 'combo-8', name: 'Sambar Rice', price: '₹269', category: 'telugu-inti-vantakalu-combos', dietary: 'veg'},
  {id: 'combo-9', name: 'Curd Rice', price: '₹269', category: 'telugu-inti-vantakalu-combos', dietary: 'veg'},

  // SHAKAHARAM KURALU
  {id: 'kura-1', name: 'Gutti Vankaya Kura', price: '₹259', category: 'shakaharam-kuralu', dietary: 'veg'},
  {id: 'kura-2', name: 'Veg Kurma', price: '₹299', category: 'shakaharam-kuralu', dietary: 'veg'},
  {id: 'kura-3', name: 'Cashew Mushroom Curry', price: '₹309', category: 'shakaharam-kuralu', dietary: 'veg'},
  {id: 'kura-4', name: 'Paneer Butter Masala', price: '₹319', category: 'shakaharam-kuralu', dietary: 'veg'},
  {id: 'kura-5', name: 'Avakaya Pappu Thalimpu', price: '₹249', category: 'shakaharam-kuralu', dietary: 'veg'},
  {id: 'kura-6', name: 'Dall Makhani', price: '₹299', category: 'shakaharam-kuralu', dietary: 'veg'},
  {id: 'kura-7', name: 'Jeedipappu Thotakura Liver Kura', price: '₹319', category: 'shakaharam-kuralu', dietary: 'non-veg'},
];

export const KITCHEN_VISUAL_PREVIEWS = [
  {
    src: '/assets/extracted/food_hanging_kebab.jpg',
    label: 'Skewered Starters',
    alt: 'Skewered grilled starter served in an iron stand with dips at Urban Mayabazar',
  },
  {
    src: '/assets/extracted/food_chicken_pulao.jpg',
    label: 'Rice & Fry Plates',
    alt: 'Spiced chicken preparation served over fragrant rice at Urban Mayabazar',
  },
  {
    src: '/assets/extracted/food_chicken_starter.jpg',
    label: 'Spicy Fry Starters',
    alt: 'Spiced crispy starter tossed with green chilli, onion, and curry leaves at Urban Mayabazar',
  },
  {
    src: '/assets/aistudio/8_ab204851.jpeg',
    label: 'Bar & Cocktails',
    alt: 'House cocktails served table-side near the entertainment screen at Urban Mayabazar',
  },
];

export const GALLERY_CATEGORIES: {id: GalleryCategoryId; label: string}[] = [
  {id: 'all', label: 'All Photos'},
  {id: 'exterior', label: 'Restaurant Exterior'},
  {id: 'outdoor', label: 'Outdoor Dining'},
  {id: 'indoor', label: 'Indoor Dining'},
  {id: 'food', label: 'Food & Specialities'},
  {id: 'bar', label: 'Bar & Drinks'},
  {id: 'entertainment', label: 'Entertainment & Ambience'},
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-ext-1',
    src: '/assets/aistudio/21_80b5f886.jpeg',
    alt: 'Urban Mayabazar terracotta exterior facade with domes, Telugu signage, palm trees, and courtyard pond',
    title: 'Iconic Terracotta Facade',
    category: 'exterior',
    categoryLabel: 'Restaurant Exterior',
    featured: true,
    aspectClass: 'aspect-[3/2]',
  },
  {
    id: 'gal-ent-1',
    src: '/assets/aistudio/4_e1493f25.jpeg',
    alt: 'Double-height interior dining hall with golden wall murals and large entertainment screen',
    title: 'Main Dining Hall & Screen',
    category: 'entertainment',
    categoryLabel: 'Entertainment & Ambience',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-bar-1',
    src: '/assets/aistudio/8_ab204851.jpeg',
    alt: 'Three colorful signature cocktails garnished with green chilli, orange, and mint at Urban Mayabazar',
    title: 'Signature Bar Pours',
    category: 'bar',
    categoryLabel: 'Bar & Drinks',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-out-1',
    src: '/assets/aistudio/3_90098006.jpeg',
    alt: 'Sunlit outdoor wooden deck seating with terracotta staircase and greenery',
    title: 'Courtyard Deck & Stairway',
    category: 'outdoor',
    categoryLabel: 'Outdoor Dining',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-ext-2',
    src: '/assets/extracted/exterior_night_glow.jpg',
    alt: 'Urban Mayabazar illuminated at night showing glowing yellow Telugu signage',
    title: 'Evening Illumination',
    category: 'exterior',
    categoryLabel: 'Restaurant Exterior',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-bar-2',
    src: '/assets/aistudio/20_20c40a1a.jpeg',
    alt: 'Wide view of the arched mint-green bar back wall stocked with spirits beneath timber beams',
    title: 'The Arched Bar Wall',
    category: 'bar',
    categoryLabel: 'Bar & Drinks',
    aspectClass: 'aspect-[16/8]',
  },
  {
    id: 'gal-ind-1',
    src: '/assets/aistudio/13_b09c3d4e.jpeg',
    alt: 'Family lounge seating with cream tufted sofas and wooden dining tables under terracotta rafters',
    title: 'Family Lounge Seating',
    category: 'indoor',
    categoryLabel: 'Indoor Dining',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-food-1',
    src: '/assets/extracted/food_hanging_kebab.jpg',
    alt: 'Skewered grilled starters presented on a table-side hanging stand with chutneys',
    title: 'Table-Side Skewer Presentation',
    category: 'food',
    categoryLabel: 'Food & Specialities',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-ext-3',
    src: '/assets/aistudio/10_373204e6.jpeg',
    alt: 'Tall dark wooden entrance gate adorned with antique gold medallions glowing at night',
    title: 'Heritage Entrance Gate',
    category: 'exterior',
    categoryLabel: 'Restaurant Exterior',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-ind-2',
    src: '/assets/aistudio/7_bfebde91.jpeg',
    alt: 'Spacious indoor dining floor with warm timber ceiling grid, wooden tables, and Telugu mural walls',
    title: 'Upper Timber-Beamed Hall',
    category: 'indoor',
    categoryLabel: 'Indoor Dining',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-food-2',
    src: '/assets/extracted/food_chicken_pulao.jpg',
    alt: 'Fragrant rice topped with spiced chicken fry served with raita on a wooden table',
    title: 'Spiced Rice & Chicken Plate',
    category: 'food',
    categoryLabel: 'Food & Specialities',
    aspectClass: 'aspect-[4/4]',
  },
  {
    id: 'gal-ent-2',
    src: '/assets/aistudio/14_33062025.jpeg',
    alt: 'Evening guests dining across both ground and mezzanine floors with live video screen',
    title: 'Vibrant Mezzanine Nights',
    category: 'entertainment',
    categoryLabel: 'Entertainment & Ambience',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-out-2',
    src: '/assets/extracted/courtyard_pond_night.jpg',
    alt: 'Serene outdoor pond courtyard with Buddha sculpture framed by bamboo trees at dusk',
    title: 'Courtyard Water Feature',
    category: 'outdoor',
    categoryLabel: 'Outdoor Dining',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-ent-3',
    src: '/assets/extracted/threeory_live_band.jpg',
    alt: 'Live Telugu band performing on stage inside Urban Mayabazar',
    title: 'Live Telugu Band Nights',
    category: 'entertainment',
    categoryLabel: 'Entertainment & Ambience',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-ind-3',
    src: '/assets/extracted/mayabazar_feast_mural.jpg',
    alt: 'Iconic hand-painted Mayabazar feast mural inside Urban Mayabazar celebrating Telugu heritage',
    title: 'The Mayabazar Feast Mural',
    category: 'indoor',
    categoryLabel: 'Indoor Dining',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-food-3',
    src: '/assets/extracted/food_chicken_starter.jpg',
    alt: 'Fiery Andhra-style starter tossed with green chilli, onions, and curry leaves',
    title: 'Andhra-Style Fry Starter',
    category: 'food',
    categoryLabel: 'Food & Specialities',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'gal-ext-4',
    src: '/assets/aistudio/18_e0d60f3d.jpeg',
    alt: 'Close-up of the terracotta architectural facade, scalloped eaves, stone steps, and palm',
    title: 'Terracotta Balcony & Steps',
    category: 'exterior',
    categoryLabel: 'Restaurant Exterior',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-food-4',
    src: '/assets/extracted/food_curry_platter.jpg',
    alt: 'Rich spiced gravy served with warm flatbread, fresh onion ring, and lemon wedge',
    title: 'House Curry & Roti',
    category: 'food',
    categoryLabel: 'Food & Specialities',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'gal-ind-4',
    src: '/assets/extracted/indoor_rattan_dining.jpg',
    alt: 'Woven dark rattan chairs beneath warm slatted terracotta ceilings with Telugu folk art mural',
    title: 'Rattan Seating & Folk Mural',
    category: 'indoor',
    categoryLabel: 'Indoor Dining',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-ent-4',
    src: '/assets/extracted/live_band_stage.jpg',
    alt: 'Evening audience enjoying live music beneath blue stage lighting',
    title: 'Stage & Nightlife Energy',
    category: 'entertainment',
    categoryLabel: 'Entertainment & Ambience',
    aspectClass: 'aspect-[4/3]',
  },
];

export const REVIEW_THEMES = [
  {
    title: 'Stylish Interiors & Ambience',
    detail: 'Guests frequently highlight the terracotta heritage exterior, warm timber ceilings, and inviting seating.',
  },
  {
    title: 'Friendly & Attentive Staff',
    detail: 'Warm hospitality and welcoming service for families, couples, and larger groups of friends.',
  },
  {
    title: 'Telugu & Andhra-Style Food',
    detail: 'Celebrated for regional Telugu flavours and comforting home-style combinations.',
  },
  {
    title: 'Non-Vegetarian Starters',
    detail: 'Strong guest appreciation for fiery coastal and spice-forward non-vegetarian starter selections.',
  },
  {
    title: 'Chicken & Mutton Preparations',
    detail: 'Praised across reviews for rich spice profiles in chicken and mutton dishes.',
  },
  {
    title: 'Live Music & Entertainment',
    detail: 'A lively dining floor paired with live band performances and large-screen entertainment.',
  },
  {
    title: 'Family-Friendly Environment',
    detail: 'Designed to bring multi-generational families, friends, and celebratory gatherings under one roof.',
  },
] as const;

export const EXPERIENCE_CHAPTERS = [
  {
    index: '01',
    title: 'Family Dining & Comforting Traditions',
    copy: 'From spacious cream lounge booths to traditional Telugu inti vantakalu, Urban Mayabazar gives families in L.B. Nagar a warm setting to share generous meals together.',
    image: '/assets/aistudio/13_b09c3d4e.jpeg',
    alt: 'Family dining lounge with comfortable cream sofas inside Urban Mayabazar',
    tags: ['Family Dining', 'Telugu Food Experiences'],
  },
  {
    index: '02',
    title: 'Live Music, Screens & Energetic Evenings',
    copy: 'As twilight settles over Sagar X Road, the double-height hall lights up with live Telugu bands, big-screen entertainment, and high-energy evenings made for friends’ gatherings.',
    image: '/assets/extracted/threeory_live_band.jpg',
    alt: 'Live Telugu band performing inside Urban Mayabazar',
    tags: ['Live Music', 'Friends’ Gatherings'],
  },
  {
    index: '03',
    title: 'Couples’ Evenings & Courtyard Calm',
    copy: 'Step through the brass-studded heritage gate to discover lush bamboo greenery, terracotta stairways, and a tranquil water feature — paired with crafted cocktails from our arched bar.',
    image: '/assets/extracted/courtyard_pond_night.jpg',
    alt: 'Outdoor courtyard water feature and seating at Urban Mayabazar',
    tags: ['Couples’ Dining', 'Bar Experience'],
  },
  {
    index: '04',
    title: 'Group Celebrations & Banquet Hosting',
    copy: 'Hosting 50 to 400 guests? Our venue accommodates birthday parties, anniversaries, kitty parties, corporate gatherings, and private celebrations with dedicated dining spaces.',
    image: '/assets/aistudio/7_bfebde91.jpeg',
    alt: 'Expansive indoor group dining floor beneath terracotta timber rafters',
    tags: ['Group Celebrations', '50–400 Guests Banquet'],
  },
] as const;
