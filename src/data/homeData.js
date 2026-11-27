import heroHarvestImg from '../assets/home/hero-harvest.jpg'
import catFreshFruitsImg from '../assets/home/cat-fresh-fruits.jpg'
import catVegetablesImg from '../assets/home/cat-vegetables.jpg'
import catDryFruitsImg from '../assets/home/cat-dry-fruits.jpg'
import catHealthySnacksImg from '../assets/home/cat-healthy-snacks.jpg'
import catSeedsSuperfoodsImg from '../assets/home/cat-seeds-superfoods.jpg'
import catNaturalDrinksImg from '../assets/home/cat-natural-drinks.jpg'
import prodKashmiriApplesImg from '../assets/home/prod-kashmiri-apples.jpg'
import prodCaliforniaAlmondsImg from '../assets/home/prod-california-almonds.jpg'
import prodBabySpinachImg from '../assets/home/prod-baby-spinach.jpg'
import prodCoconutOilImg from '../assets/home/prod-coconut-oil.jpg'

export const HERO_DATA = {
  badge: '100% Certified Organic • Direct from Farm',
  titleLine1: 'Eat Fresh.',
  titleLine2: 'Live Healthy.',
  subtitle:
    'Discover nature’s goodness with fresh, handpicked organic harvests and nourishing pantry superfoods delivered to your doorstep within 3 hours.',
  image: heroHarvestImg,
  imageAlt:
    'Freshly harvested organic fruits, crisp heirloom vegetables, kale, strawberries, and golden citrus in wooden crates',
  harvestTagTitle: 'Harvested Today, 6:00 AM',
  harvestTagSubtitle: 'Direct from Nashik & Ooty Co-ops',
  stats: [
    { value: '50k+', label: 'Happy Families', accent: false },
    { value: '100%', label: 'Pesticide-Free', accent: false },
    { value: '3 Hours', label: 'Express Delivery', accent: true },
  ],
}

export const HOME_CATEGORIES = [
  {
    id: 'fresh-fruits',
    name: 'Fresh Fruits',
    countLabel: '32+ Varieties',
    to: '/category/fresh-fruits',
    image: catFreshFruitsImg,
    alt: 'Fresh crisp organic red apples and blueberries with morning dew drops',
  },
  {
    id: 'vegetables',
    name: 'Vegetables',
    countLabel: '45+ Varieties',
    to: '/category/vegetables',
    image: catVegetablesImg,
    alt: 'Vibrant organic broccoli, sweet bell peppers, and fresh carrots on eco linen cloth',
  },
  {
    id: 'dry-fruits-nuts',
    name: 'Dry Fruits & Nuts',
    countLabel: '28+ Varieties',
    to: '/category/dry-fruits-nuts',
    image: catDryFruitsImg,
    alt: 'Artisanal clay bowls filled with raw California almonds, golden cashews, and organic walnuts',
  },
  {
    id: 'healthy-snacks',
    name: 'Healthy Snacks',
    countLabel: '36+ Items',
    to: '/category/healthy-snacks',
    image: catHealthySnacksImg,
    alt: 'Roasted spiced makhana fox nuts and multi-grain health crackers in ceramic bowls',
  },
  {
    id: 'seeds-superfoods',
    name: 'Seeds & Superfoods',
    countLabel: '19+ Items',
    to: '/category/seeds-superfoods',
    image: catSeedsSuperfoodsImg,
    alt: 'Assorted organic chia seeds, flax seeds, and pumpkin seeds in wooden spoons',
  },
  {
    id: 'natural-drinks',
    name: 'Natural Drinks',
    countLabel: '16+ Drinks',
    to: '/category/natural-drinks',
    image: catNaturalDrinksImg,
    alt: 'Glass bottles of cold-pressed green juice and tender coconut water surrounded by herbs',
  },
]

export const BEST_SELLER_FILTERS = [
  'All',
  'Organic Fruits',
  'Vegetables',
  'Dry Fruits',
  'Superfoods',
]

export const BEST_SELLER_PRODUCTS = [
  {
    id: 'kashmiri-apples',
    name: 'Organic Kashmiri Apples',
    description: 'Sweet, crisp, high-altitude orchard harvest',
    weight: '1 kg Net',
    rating: '4.9',
    reviews: 210,
    price: 249,
    mrp: 299,
    badge: '17% OFF',
    badgeTone: 'promo',
    category: 'Organic Fruits',
    image: prodKashmiriApplesImg,
    alt: 'Crisp mountain-grown organic Kashmiri red apples in a rustic woven wicker basket',
  },
  {
    id: 'california-almonds',
    name: 'California Raw Almonds',
    description: 'Jumbo unpasteurized, nutrient-dense',
    weight: '500 g Box',
    rating: '4.8',
    reviews: 340,
    price: 480,
    mrp: 550,
    badge: '15% OFF',
    badgeTone: 'promo',
    category: 'Dry Fruits',
    image: prodCaliforniaAlmondsImg,
    alt: 'Raw premium California almonds in a modern ceramic bowl on warm oak wood',
  },
  {
    id: 'baby-spinach',
    name: 'Hydroponic Baby Spinach',
    description: 'Triple-washed, chemical residue-free',
    weight: '250 g Box',
    rating: '4.9',
    reviews: 185,
    price: 120,
    mrp: 140,
    badge: 'NEW CROP',
    badgeTone: 'secondary',
    category: 'Vegetables',
    image: prodBabySpinachImg,
    alt: 'Tender hydroponic baby spinach leaves in a biodegradable carton',
  },
  {
    id: 'virgin-coconut-oil',
    name: 'Cold Pressed Virgin Coconut Oil',
    description: 'Traditional wooden chekku pressed',
    weight: '500 ml Glass Jar',
    rating: '4.9',
    reviews: 412,
    price: 349,
    mrp: 399,
    badge: '12% OFF',
    badgeTone: 'promo',
    category: 'Superfoods',
    image: prodCoconutOilImg,
    alt: 'Cold pressed virgin coconut oil in a clear glass bottle with fresh coconut',
  },
]

export const WHY_CHOOSE_FEATURES = [
  {
    id: 'farm-fresh',
    icon: 'agriculture',
    title: '100% Farm Fresh',
    description:
      'Handpicked daily from verified certified organic soil partners with zero storage delay.',
  },
  {
    id: 'no-chemicals',
    icon: 'sanitizer',
    title: 'No Chemicals or Toxins',
    description:
      'Zero synthetic pesticides, artificial waxes, or added preservatives. Ever.',
  },
  {
    id: 'express-delivery',
    icon: 'local_shipping',
    title: 'Express 3-Hour Delivery',
    description:
      'Chilled temperature-controlled transit preserves raw living nutrients until delivered.',
  },
  {
    id: 'zero-plastic',
    icon: 'compost',
    title: 'Zero-Plastic Packaging',
    description:
      '100% compostable cassava boxes and reusable organic cotton sacs for a greener planet.',
  },
]

export const TESTIMONIALS = [
  {
    id: 'ananya',
    initials: 'AS',
    name: 'Ananya Sharma',
    meta: 'Mumbai • Club Member',
    quote:
      '“The baby spinach and Kashmiri apples were visibly fresher than any organic store in Bandra. Arrived crisp within 2 hours. My daily kitchen staple now!”',
  },
  {
    id: 'devendra',
    initials: 'DP',
    name: 'Devendra Patel',
    meta: 'Bengaluru • Verified Buyer',
    quote:
      '“Finally an organic brand that delivers on the zero-plastic promise. The cassava boxes and cold-pressed virgin coconut oil quality are unmatched.”',
  },
  {
    id: 'priya',
    initials: 'PS',
    name: 'Priya Sundaram',
    meta: 'Delhi NCR • Verified Buyer',
    quote:
      '“The raw almonds and chia seeds have transformed my morning nutrition routine. Super high quality, clean packaging, and dependable delivery.”',
  },
]
