/**
 * SHUDDHO IMAGE ROUTER UTILITY
 * Returns premium high-resolution Unsplash images for products & heroes.
 */

const CATEGORY_IMAGES = {
  superfood: [
    'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=600&auto=format&fit=crop&q=80', // Moringa green powder
    'https://images.unsplash.com/photo-1622484211148-716598e04044?w=600&auto=format&fit=crop&q=80', // Matcha bowl
    'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=600&auto=format&fit=crop&q=80', // Herbal green leaves
    'https://images.unsplash.com/photo-1540982699273-d3a943d2c94a?w=600&auto=format&fit=crop&q=80', // Green tea dry
  ],
  spices: [
    'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80', // Turmeric powder
    'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&auto=format&fit=crop&q=80', // Spices mix
    'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=600&auto=format&fit=crop&q=80', // Chili powder
    'https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=600&auto=format&fit=crop&q=80', // Ground spice
  ],
  dehydrated: [
    'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&auto=format&fit=crop&q=80', // Dried lemon slices
    'https://images.unsplash.com/photo-1597854710119-a1183b33db7c?w=600&auto=format&fit=crop&q=80', // Citrus tea
    'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600&auto=format&fit=crop&q=80', // Dried fruit mix
  ],
  wellness: [
    'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80', // Hibiscus tea
    'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=600&auto=format&fit=crop&q=80', // Herbal tea infusion
    'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&auto=format&fit=crop&q=80', // Tea bowl
  ],
  innovations: [
    'https://images.unsplash.com/photo-1502741126161-b048400d085d?w=600&auto=format&fit=crop&q=80', // Bark / Seeds
    'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80', // Organic seeds
  ],
  cosmetics: [
    'https://images.unsplash.com/photo-1608248597481-496100c80836?w=600&auto=format&fit=crop&q=80', // Clay/Botanical bowl
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&auto=format&fit=crop&q=80', // Oils & Herbs
  ],
  kitchen: [
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80', // Grain blend
    'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&auto=format&fit=crop&q=80', // Chef kitchen spices
  ]
};

// Specific image overrides for hero/important items
const PRODUCT_OVERRIDES = {
  // Moringa
  'MORINGA-001': {
    product: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=600&auto=format&fit=crop&q=80',
    hero: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=1200&auto=format&fit=crop&q=80'
  },
  // Lemon Slices
  'DEHYDRATED-LEMON-001': {
    product: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&auto=format&fit=crop&q=80',
    hero: 'https://images.unsplash.com/photo-1582737517243-d5a9db2ae82a?w=1200&auto=format&fit=crop&q=80'
  },
  // Hibiscus
  'HIBISCUS-TEA-001': {
    product: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80',
    hero: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=1200&auto=format&fit=crop&q=80'
  },
  // Turmeric
  'TURMERIC-POWDER-001': {
    product: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80',
    hero: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1200&auto=format&fit=crop&q=80'
  }
};

export const getProductImage = (product) => {
  if (!product) return 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&q=80';
  
  // Check overrides first
  if (PRODUCT_OVERRIDES[product.sku]?.product) {
    return PRODUCT_OVERRIDES[product.sku].product;
  }
  
  // fallback based on category
  const list = CATEGORY_IMAGES[product.category] || CATEGORY_IMAGES.superfood;
  const index = Math.abs(product.id || 0) % list.length;
  return list[index];
};

export const getHeroImage = (product) => {
  if (!product) return 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=1200&q=80';
  
  // Check overrides first
  if (PRODUCT_OVERRIDES[product.sku]?.hero) {
    return PRODUCT_OVERRIDES[product.sku].hero;
  }
  
  // fallback based on category
  const list = CATEGORY_IMAGES[product.category] || CATEGORY_IMAGES.superfood;
  const index = Math.abs(product.id || 0) % list.length;
  // Convert standard size to larger hero size
  return list[index].replace('w=600', 'w=1200');
};
