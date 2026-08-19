export interface Product {
  id: string;
  name: string;
  category: 'cakes' | 'pastries' | 'coffee' | 'tea' | 'desserts';
  price: number;
  rating: number;
  reviewsCount: number;
  description: string;
  image: string;
  tags: string[];
  dietary: ('gluten-free' | 'vegan' | 'nut-free' | 'organic')[];
  bestseller?: boolean;
  featured?: boolean;
  prepTime?: string;
  ingredients?: string[];
  calories?: number;
  availableSizes?: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'cake-rose-pistachio',
    name: 'Rose & Pistachio Velvet Layer Cake',
    category: 'cakes',
    price: 48.00,
    rating: 4.9,
    reviewsCount: 128,
    description: 'Soft vanilla sponge layers infused with organic damask rosewater, layered with silky pistachio praline cream, topped with candied crushed pistachios and fresh raspberry reduction.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80',
    tags: ['Signature', 'Pastel Rose', 'Bestseller'],
    dietary: ['organic'],
    bestseller: true,
    featured: true,
    prepTime: '24 hours advance order',
    ingredients: ['Pastry Flour', 'Organic Rosewater', 'Bronte Pistachios', 'Fresh Milk Butter', 'Madagascar Vanilla Bean'],
    calories: 380,
    availableSizes: ['6 inch (6-8 slices)', '8 inch (10-12 slices)', '10 inch (16-20 slices)']
  },
  {
    id: 'cake-lavender-earl-grey',
    name: 'Lavender & Earl Grey Chiffon Cake',
    category: 'cakes',
    price: 45.00,
    rating: 4.8,
    reviewsCount: 94,
    description: 'Light-as-air Earl Grey tea infused chiffon cake filled with French lavender infused white chocolate mousse and blueberry compote.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80',
    tags: ['Floral', 'Tea Infused'],
    dietary: ['organic', 'nut-free'],
    bestseller: true,
    featured: true,
    prepTime: '12 hours advance order',
    ingredients: ['Bergamot Earl Grey Leaf', 'Culinary Lavender', 'Organic Eggs', 'French Cream'],
    calories: 320,
    availableSizes: ['6 inch (6-8 slices)', '8 inch (10-12 slices)']
  },
  {
    id: 'cake-salted-caramel-chocolate',
    name: 'Belgian Dark Chocolate & Salted Caramel Cake',
    category: 'cakes',
    price: 52.00,
    rating: 5.0,
    reviewsCount: 156,
    description: 'Decadent 70% Valrhona dark chocolate cake stacked with hand-whipped fleur de sel caramel and crunchy roasted hazelnut praline.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    tags: ['Rich Chocolate', 'Decadent'],
    dietary: ['organic'],
    bestseller: true,
    featured: true,
    prepTime: '12 hours advance order',
    ingredients: ['Valrhona 70% Chocolate', 'Fleur de Sel', 'Heavy Cream', 'Piedmont Hazelnuts'],
    calories: 450,
    availableSizes: ['6 inch (6-8 slices)', '8 inch (10-12 slices)', '10 inch (16-20 slices)']
  },
  {
    id: 'pastry-strawberry-tart',
    name: 'Strawberry & Cream Blossom Tart',
    category: 'pastries',
    price: 8.50,
    rating: 4.9,
    reviewsCount: 88,
    description: 'Crispy butter sablé tart shell filled with Madagascar vanilla bean pastry cream, crowned with ripe farm-fresh strawberries and edible gold leaf.',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=80',
    tags: ['Fresh Fruit', 'Artisanal Tart'],
    dietary: ['nut-free'],
    bestseller: true,
    featured: true,
    prepTime: 'Fresh Daily',
    ingredients: ['French Butter', 'Vanilla Bean', 'Organic Strawberries', 'Pastry Flour'],
    calories: 290
  },
  {
    id: 'pastry-almond-croissant',
    name: 'Double Baked Honey Almond Croissant',
    category: 'pastries',
    price: 6.00,
    rating: 4.8,
    reviewsCount: 112,
    description: 'Flaky 81-layer croissant soaked in orange blossom syrup, filled with rich almond frangipane paste and toasted sliced almonds.',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    tags: ['Freshly Baked', 'Classic'],
    dietary: ['organic'],
    bestseller: true,
    featured: false,
    prepTime: 'Baked Hourly',
    ingredients: ['AOP French Butter', 'Almond Flour', 'Wildflower Honey', 'Orange Blossom Water'],
    calories: 360
  },
  {
    id: 'coffee-vanilla-rose-latte',
    name: 'Iced Vanilla Rose Velvet Latte',
    category: 'coffee',
    price: 6.50,
    rating: 4.9,
    reviewsCount: 210,
    description: 'Double shot of Ethiopian Yirgacheffe specialty espresso, house-made Madagascar vanilla syrup, organic rose essence, topped with cold oat foam.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    tags: ['Signature Drink', 'Iced Coffee'],
    dietary: ['vegan', 'gluten-free', 'nut-free'],
    bestseller: true,
    featured: true,
    prepTime: 'Made to Order',
    ingredients: ['Single Origin Espresso', 'Madagascar Vanilla Bean', 'Damask Rose Petal Water', 'Organic Oat Milk'],
    calories: 140,
    availableSizes: ['12 oz Regular', '16 oz Large']
  },
  {
    id: 'coffee-honey-lavender-flat-white',
    name: 'Honey Lavender Flat White',
    category: 'coffee',
    price: 5.75,
    rating: 4.7,
    reviewsCount: 95,
    description: 'Velvety micro-foamed whole milk poured over double espresso infused with wildflower honey and subtle culinary lavender blossom.',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    tags: ['Hot Coffee', 'Seasonal'],
    dietary: ['gluten-free', 'nut-free'],
    bestseller: false,
    featured: false,
    prepTime: 'Made to Order',
    ingredients: ['Espresso', 'Whole Grass-fed Milk', 'Wildflower Honey', 'Lavender Blossom'],
    calories: 180,
    availableSizes: ['8 oz Regular', '12 oz Large']
  },
  {
    id: 'tea-matcha-cloud-latte',
    name: 'Ceremonial Matcha Cloud Latte',
    category: 'tea',
    price: 6.75,
    rating: 4.9,
    reviewsCount: 178,
    description: 'First-harvest Uji ceremonial grade green tea whisked with warm almond milk, layered over sweet coconut cold foam and dusted with matcha powder.',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
    tags: ['Uji Matcha', 'Antioxidant Rich'],
    dietary: ['vegan', 'gluten-free'],
    bestseller: true,
    featured: true,
    prepTime: 'Whisked Fresh',
    ingredients: ['Uji Ceremonial Matcha', 'Almond Milk', 'Coconut Milk Foam', 'Agave Nectar'],
    calories: 130,
    availableSizes: ['12 oz Regular', '16 oz Large']
  },
  {
    id: 'tea-peach-hibiscus-spritzer',
    name: 'Peach & Wild Hibiscus Cold Brew Spritzer',
    category: 'tea',
    price: 5.50,
    rating: 4.8,
    reviewsCount: 82,
    description: 'Sparkling cold-brewed Egyptian hibiscus tea infused with fresh white peach puree, mint, and a hint of sparkling mineral water.',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',
    tags: ['Refreshing', 'Iced Spritzer'],
    dietary: ['vegan', 'gluten-free', 'nut-free'],
    bestseller: false,
    featured: false,
    prepTime: 'Made to Order',
    ingredients: ['Egyptian Hibiscus', 'White Peach Puree', 'Sparkling Mineral Water', 'Fresh Mint Leaves'],
    calories: 90,
    availableSizes: ['16 oz Regular', '20 oz Large']
  },
  {
    id: 'dessert-raspberry-macaron-box',
    name: 'Artisanal Macaron Gift Box (Set of 6)',
    category: 'desserts',
    price: 18.00,
    rating: 5.0,
    reviewsCount: 140,
    description: 'Delicate Parisian almond meringue shells with smooth ganache fillings: Raspberry Rose, Salted Caramel, Pistachio, Earl Grey, Vanilla Bean, and Dark Passionfruit.',
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=800&q=80',
    tags: ['Gift Idea', 'Parisian Classic'],
    dietary: ['gluten-free'],
    bestseller: true,
    featured: true,
    prepTime: 'Available Daily',
    ingredients: ['California Almond Flour', 'Organic Egg Whites', 'White & Dark Chocolate', 'Fruit Purees'],
    calories: 420
  },
  {
    id: 'dessert-tiramisu-glass',
    name: 'Classic Espresso Tiramisu in Crystal Jar',
    category: 'desserts',
    price: 9.50,
    rating: 4.9,
    reviewsCount: 105,
    description: 'Savoiardi ladyfingers soaked in our signature espresso cold brew and Dark Rum, layered with Italian mascarpone sabayon and Valrhona cocoa dust.',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    tags: ['Italian Classic', 'Coffee Infused'],
    dietary: ['nut-free'],
    bestseller: false,
    featured: false,
    prepTime: 'Fresh Daily',
    ingredients: ['Italian Mascarpone', 'Savoiardi Ladyfingers', 'Cold Brew Espresso', 'Valrhona Cocoa'],
    calories: 340
  },
  {
    id: 'pastry-lemon-blueberry-scone',
    name: 'Gluten-Free Lemon Blueberry Scone',
    category: 'pastries',
    price: 5.25,
    rating: 4.7,
    reviewsCount: 64,
    description: 'Moist oat flour scone packed with wild Maine blueberries, drizzled with zesty organic lemon glaze.',
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=800&q=80',
    tags: ['Gluten-Free', 'Fresh Berries'],
    dietary: ['gluten-free', 'nut-free', 'organic'],
    bestseller: false,
    featured: false,
    prepTime: 'Baked Daily',
    ingredients: ['Gluten-Free Oat Flour', 'Wild Blueberries', 'Organic Lemon Zest', 'Grass-fed Butter'],
    calories: 270
  }
];

export const CAKE_BUILDER_OPTIONS = {
  tiers: [
    { id: '1-tier', name: '1 Tier (6 Inch - Serves 8)', price: 40 },
    { id: '2-tier', name: '2 Tiers (8" + 6" - Serves 18)', price: 85 },
    { id: '3-tier', name: '3 Tiers (10" + 8" + 6" - Serves 35)', price: 150 }
  ],
  sponges: [
    { id: 'vanilla', name: 'Madagascar Vanilla Bean', price: 0, color: '#FFF5E4' },
    { id: 'chocolate', name: 'Belgian Dark Chocolate', price: 5, color: '#4A2E2B' },
    { id: 'red-velvet', name: 'Classic Red Velvet', price: 5, color: '#8B1E26' },
    { id: 'pistachio', name: 'Bronte Pistachio Sponge', price: 8, color: '#D4E2B9' },
    { id: 'lemon-earl-grey', name: 'Lemon Earl Grey Infused', price: 6, color: '#F3E5AB' }
  ],
  fillings: [
    { id: 'wild-berry', name: 'Wild Berry Compote & Cream', price: 0 },
    { id: 'salted-caramel', name: 'Fleur de Sel Caramel & Nuts', price: 4 },
    { id: 'passionfruit', name: 'Tangy Passionfruit Curd', price: 5 },
    { id: 'espresso-mousse', name: 'Dark Espresso Mousse', price: 4 },
    { id: 'rose-raspberry', name: 'Rosewater Raspberry Reduction', price: 6 }
  ],
  frostings: [
    { id: 'cream-white', name: 'Creamy Silk White', color: '#FAF6F0', price: 0 },
    { id: 'pastel-pink', name: 'Soft Pastel Rose', color: '#F8E8EE', price: 0 },
    { id: 'soft-lavender', name: 'Dusty Lavender', color: '#E8E5F0', price: 0 },
    { id: 'sage-mint', name: 'Sage Mint Green', color: '#E8F0EC', price: 0 },
    { id: 'nude-rustic', name: 'Semi-Nude Rustic Vanilla', color: '#F2E8DC', price: 0 }
  ],
  toppings: [
    { id: 'fresh-berries', name: 'Organic Fresh Strawberries & Blueberries', price: 8 },
    { id: 'gold-leaf', name: '24K Edible Gold Leaf Accents', price: 12 },
    { id: 'macarons', name: 'Mini French Macarons (4 pcs)', price: 10 },
    { id: 'dried-flowers', name: 'Edible Pressed Flower Petals', price: 7 },
    { id: 'drizzle', name: 'Warm Belgian Chocolate Drizzle', price: 5 }
  ]
};

export const CAFE_LOCATIONS = [
  {
    id: 'downtown',
    name: 'Downtown Flagship Boutique',
    address: '428 Grand Blossom Ave, Suite 100',
    city: 'New York, NY 10013',
    phone: '+1 (212) 555-0182',
    hours: 'Mon - Sun: 7:30 AM - 9:00 PM',
    status: 'Open Now',
    features: ['Pastry Counter', 'Barista Bar', 'Outdoor Patio', 'Wi-Fi']
  },
  {
    id: 'botanical',
    name: 'Botanical Garden Conservatory Cafe',
    address: '150 Flora Way, Green Garden Park',
    city: 'Brooklyn, NY 11225',
    phone: '+1 (718) 555-0194',
    hours: 'Tue - Sun: 8:00 AM - 8:00 PM',
    status: 'Open Now',
    features: ['Terrace Seating', 'Custom Cake Studio', 'Specialty Teas']
  },
  {
    id: 'old-town',
    name: 'Old Town Historic Corner',
    address: '88 Cobblestone Lane',
    city: 'Hoboken, NJ 07030',
    phone: '+1 (201) 555-0143',
    hours: 'Mon - Sun: 8:00 AM - 9:30 PM',
    status: 'Open Now',
    features: ['Cozy Fireplace', 'Espresso Tasting Lab', 'Bakery Kitchen View']
  }
];

export const FAQS = [
  {
    category: 'Ordering & Lead Times',
    question: 'How far in advance should I order custom cakes?',
    answer: 'For custom tier cakes, we recommend ordering at least 48 to 72 hours in advance. For signature menu cakes, orders placed before 1:00 PM can be prepared for next-day pickup or delivery.'
  },
  {
    category: 'Ordering & Lead Times',
    question: 'Can I request custom icing inscriptions or card notes?',
    answer: 'Absolutely! Every cake order includes a complimentary custom hand-scripted chocolate plaque or gift card message. You can enter your personalized note during product selection or in your cart.'
  },
  {
    category: 'Dietary & Allergens',
    question: 'Do you offer Vegan or Gluten-Free options?',
    answer: 'Yes! We have dedicated gluten-free cake chiffon lines, plant-based oat milk drinks, and vegan macarons crafted with aquafaba. Look for the "Gluten-Free" or "Vegan" tags in our shop catalog.'
  },
  {
    category: 'Delivery & Shipping',
    question: 'How are cakes delivered safely?',
    answer: 'All our deliveries are transported in temperature-controlled refrigerated delivery vehicles with specialized cake shock-absorbing pedestals to ensure your cake arrives in pristine condition.'
  },
  {
    category: 'Delivery & Shipping',
    question: 'What is your delivery fee structure?',
    answer: 'We offer FREE local delivery for all orders over $50 within a 15-mile radius. For orders under $50, a flat $5.00 delivery fee applies.'
  }
];
