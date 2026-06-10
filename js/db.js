// ═══════════════════════════════════════════════════════════════
//  db.js  —  localStorage-backed mock database
// ═══════════════════════════════════════════════════════════════

const DB = {
  // ── seed products ──────────────────────────────────────────
  SEED_PRODUCTS: [
    { _id:'p1', name:'Samsung Galaxy S24 Ultra', slug:'samsung-galaxy-s24-ultra', brand:'Samsung', category:'Electronics', price:109999, originalPrice:129999, discount:15, countInStock:45, rating:4.7, numReviews:1284, numSold:3200, isFeatured:true, badge:'Best Seller', isActive:true, description:'The ultimate Galaxy experience with 200MP camera, S Pen and titanium frame. Features the latest Snapdragon 8 Gen 3 processor with 12GB RAM.', images:[{url:'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',alt:'Samsung S24'}], specs:{Display:'6.8" Dynamic AMOLED', Processor:'Snapdragon 8 Gen 3', RAM:'12GB', Storage:'256GB', Battery:'5000 mAh'}, reviews:[], tags:['smartphone','android'] },
    { _id:'p2', name:'Apple iPhone 15 Pro Max', slug:'apple-iphone-15-pro-max', brand:'Apple', category:'Electronics', price:159999, originalPrice:179999, discount:11, countInStock:30, rating:4.8, numReviews:2456, numSold:5100, isFeatured:true, badge:'Hot Deal', isActive:true, description:'iPhone 15 Pro Max with titanium design, A17 Pro chip, and 48MP camera system with 5x optical zoom.', images:[{url:'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',alt:'iPhone 15'}], specs:{Display:'6.7" Super Retina XDR', Processor:'A17 Pro', RAM:'8GB', Storage:'256GB', Battery:'4422 mAh'}, reviews:[], tags:['smartphone','ios'] },
    { _id:'p3', name:'Sony WH-1000XM5 Headphones', slug:'sony-wh-1000xm5', brand:'Sony', category:'Electronics', price:24999, originalPrice:34999, discount:29, countInStock:60, rating:4.6, numReviews:876, numSold:2100, isFeatured:false, badge:'30% Off', isActive:true, description:'Industry-leading noise canceling headphones with 30-hour battery and premium sound quality.', images:[{url:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',alt:'Sony headphones'}], specs:{Type:'Over-ear', 'Noise Canceling':'Yes', Battery:'30 hours', Driver:'30mm', Connectivity:'Bluetooth 5.2'}, reviews:[], tags:['headphones','audio'] },
    { _id:'p4', name:'MacBook Air M3 13"', slug:'macbook-air-m3', brand:'Apple', category:'Electronics', price:114900, originalPrice:124900, discount:8, countInStock:25, rating:4.9, numReviews:634, numSold:1400, isFeatured:true, badge:'New', isActive:true, description:'Supercharged by M3 chip with 18-hour battery, 13.6" Liquid Retina display and fanless design.', images:[{url:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',alt:'MacBook Air'}], specs:{Chip:'Apple M3', RAM:'8GB', Storage:'256GB SSD', Display:'13.6" Liquid Retina', Battery:'18 hours'}, reviews:[], tags:['laptop','apple'] },
    { _id:'p5', name:'Nike Air Max 270', slug:'nike-air-max-270', brand:'Nike', category:'Fashion', price:9995, originalPrice:12995, discount:23, countInStock:100, rating:4.4, numReviews:543, numSold:1800, isFeatured:false, badge:'Best Seller', isActive:true, description:'The Nike Air Max 270 delivers Max Air cushioning for all-day comfort. A sleek, modern silhouette with breathable mesh upper.', images:[{url:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',alt:'Nike Air Max'}], specs:{Material:'Mesh upper', Sole:'Rubber', 'Air Unit':'270 Max Air', Fit:'Standard'}, reviews:[], tags:['shoes','running'] },
    { _id:'p6', name:'Levi\'s 511 Slim Fit Jeans', slug:'levis-511-slim-fit', brand:"Levi's", category:'Fashion', price:2999, originalPrice:4500, discount:33, countInStock:200, rating:4.3, numReviews:987, numSold:3400, isFeatured:false, badge:'', isActive:true, description:'Classic slim fit jeans in stretch fabric for comfort and style. Perfect for everyday wear.', images:[{url:'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',alt:'Levis Jeans'}], specs:{Fit:'Slim', Material:'99% Cotton 1% Elastane', Rise:'Regular', Closure:'Button fly'}, reviews:[], tags:['jeans','casual'] },
    { _id:'p7', name:'Instant Pot Duo 7-in-1', slug:'instant-pot-duo-7in1', brand:'Instant Pot', category:'Home & Kitchen', price:6999, originalPrice:9999, discount:30, countInStock:80, rating:4.5, numReviews:2341, numSold:4200, isFeatured:true, badge:'30% Off', isActive:true, description:'7-in-1 multi-use programmable pressure cooker. Replaces 7 kitchen appliances — pressure cooker, slow cooker, rice cooker and more.', images:[{url:'https://images.unsplash.com/photo-1585515320310-259814833e62?w=500',alt:'Instant Pot'}], specs:{Capacity:'6 Quart', Functions:'7-in-1', Material:'Stainless Steel', Wattage:'1000W'}, reviews:[], tags:['kitchen','cooking'] },
    { _id:'p8', name:'IKEA KALLAX Shelf Unit', slug:'ikea-kallax-shelf', brand:'IKEA', category:'Home & Kitchen', price:8999, originalPrice:10999, discount:18, countInStock:40, rating:4.2, numReviews:456, numSold:890, isFeatured:false, badge:'', isActive:true, description:'Versatile shelf unit that works as room divider, sideboard or TV bench. 4 compartments for storage.', images:[{url:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500',alt:'IKEA shelf'}], specs:{Dimensions:'77x77 cm', Material:'Particleboard', Compartments:'4', Color:'White'}, reviews:[], tags:['furniture','storage'] },
    { _id:'p9', name:'Fitbit Charge 6 Fitness Tracker', slug:'fitbit-charge-6', brand:'Fitbit', category:'Sports', price:13999, originalPrice:17999, discount:22, countInStock:55, rating:4.4, numReviews:765, numSold:1560, isFeatured:true, badge:'', isActive:true, description:'Advanced health tracking with built-in GPS, heart rate monitoring, sleep tracking and 7-day battery life.', images:[{url:'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500',alt:'Fitbit'}], specs:{Display:'AMOLED', GPS:'Built-in', Battery:'7 days', 'Water Resistance':'50m'}, reviews:[], tags:['fitness','wearable'] },
    { _id:'p10', name:'Atomic Habits by James Clear', slug:'atomic-habits', brand:'Penguin Random House', category:'Books', price:399, originalPrice:799, discount:50, countInStock:500, rating:4.8, numReviews:12456, numSold:24000, isFeatured:false, badge:'50% Off', isActive:true, description:'The #1 New York Times bestseller. A revolutionary system to get 1% better every day and build habits that last.', images:[{url:'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',alt:'Atomic Habits'}], specs:{Author:'James Clear', Pages:'320', Publisher:'Penguin', Language:'English', ISBN:'9780735211292'}, reviews:[], tags:['self-help','productivity'] },
    { _id:'p11', name:'Maybelline Fit Me Foundation', slug:'maybelline-fit-me-foundation', brand:'Maybelline', category:'Beauty', price:399, originalPrice:599, discount:33, countInStock:300, rating:4.2, numReviews:3456, numSold:8900, isFeatured:false, badge:'', isActive:true, description:'Lightweight liquid foundation that matches skin tone and texture. SPF 18 protection with natural finish.', images:[{url:'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500',alt:'Foundation'}], specs:{SPF:'18', Finish:'Natural Matte', Coverage:'Medium to Full', Skin_Type:'Normal to Oily'}, reviews:[], tags:['makeup','skincare'] },
    { _id:'p12', name:'LEGO Technic Bugatti Chiron', slug:'lego-technic-bugatti', brand:'LEGO', category:'Toys', price:14999, originalPrice:18999, discount:21, countInStock:35, rating:4.9, numReviews:234, numSold:560, isFeatured:true, badge:'New', isActive:true, description:'Authentic replica of the Bugatti Chiron with 3599 pieces. Features working 8-speed gearbox and detailed interior.', images:[{url:'https://images.unsplash.com/photo-1559535332-db9971090158?w=500',alt:'LEGO Bugatti'}], specs:{Pieces:'3599', Age:'16+', Dimensions:'13x55x24 cm', 'Set Number':'42083'}, reviews:[], tags:['lego','building'] },
    { _id:'p13', name:'OnePlus 12 5G', slug:'oneplus-12-5g', brand:'OnePlus', category:'Electronics', price:64999, originalPrice:74999, discount:13, countInStock:70, rating:4.5, numReviews:456, numSold:1200, isFeatured:false, badge:'', isActive:true, description:'Flagship killer with Snapdragon 8 Gen 3, 50MP Hasselblad camera and 100W SUPERVOOC charging.', images:[{url:'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500',alt:'OnePlus 12'}], specs:{Display:'6.82" LTPO AMOLED', Processor:'Snapdragon 8 Gen 3', RAM:'12GB', Storage:'256GB', Charging:'100W'}, reviews:[], tags:['smartphone','android'] },
    { _id:'p14', name:'Adidas Ultraboost 22', slug:'adidas-ultraboost-22', brand:'Adidas', category:'Fashion', price:14999, originalPrice:17999, discount:17, countInStock:85, rating:4.6, numReviews:678, numSold:2300, isFeatured:false, badge:'', isActive:true, description:'Responsive Boost midsole returns energy with every stride. Primeknit upper adapts to your foot shape.', images:[{url:'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500',alt:'Adidas Ultraboost'}], specs:{Material:'Primeknit', Sole:'Continental Rubber', Technology:'Boost', Drop:'10mm'}, reviews:[], tags:['shoes','running'] },
    { _id:'p15', name:'Dyson V15 Detect Vacuum', slug:'dyson-v15-detect', brand:'Dyson', category:'Home & Kitchen', price:52900, originalPrice:62900, discount:16, countInStock:20, rating:4.7, numReviews:345, numSold:780, isFeatured:true, badge:'', isActive:true, description:'Laser reveals microscopic dust. Piezo sensor counts and measures particles. Automatically increases suction when it matters.', images:[{url:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500',alt:'Dyson Vacuum'}], specs:{Suction:'230 AW', Battery:'60 min', Dustbin:'0.77L', Weight:'3.1kg', Filter:'HEPA'}, reviews:[], tags:['vacuum','cleaning'] },
    { _id:'p16', name:'The Psychology of Money', slug:'psychology-of-money', brand:'Jaico Publishing', category:'Books', price:299, originalPrice:499, discount:40, countInStock:600, rating:4.7, numReviews:8765, numSold:18000, isFeatured:false, badge:'40% Off', isActive:true, description:'Timeless lessons on wealth, greed, and happiness. Morgan Housel shares 19 short stories exploring the strange ways people think about money.', images:[{url:'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500',alt:'Psychology of Money'}], specs:{Author:'Morgan Housel', Pages:'256', Publisher:'Jaico', Language:'English'}, reviews:[], tags:['finance','investing'] },
  ],

  SEED_COUPONS: [
    { _id:'c1', code:'WELCOME10', type:'percentage', value:10, minOrderAmount:500,  maxDiscountAmount:200, description:'10% off on first order', isActive:true, expiresAt:'2099-12-31' },
    { _id:'c2', code:'FLAT200',   type:'fixed',      value:200, minOrderAmount:1000, maxDiscountAmount:200, description:'Flat ₹200 off',         isActive:true, expiresAt:'2099-12-31' },
    { _id:'c3', code:'SAVE500',   type:'fixed',      value:500, minOrderAmount:3000, maxDiscountAmount:500, description:'Save ₹500',             isActive:true, expiresAt:'2099-12-31' },
    { _id:'c4', code:'TECH15',    type:'percentage', value:15,  minOrderAmount:5000, maxDiscountAmount:1500,description:'15% off on electronics', isActive:true, expiresAt:'2099-12-31' },
  ],

  SEED_USERS: [
    { _id:'u1', name:'Admin User',   email:'admin@shopiq.com',    password:'Admin@1234',   role:'admin',    phone:'9876543210', isActive:true, address:{street:'1 Admin St',city:'Mumbai',state:'Maharashtra',pincode:'400001',country:'India'}, wishlist:[], createdAt: new Date().toISOString() },
    { _id:'u2', name:'Priya Sharma', email:'priya@example.com',   password:'User@1234',    role:'customer', phone:'9123456789', isActive:true, address:{street:'12 MG Road',city:'Bengaluru',state:'Karnataka',pincode:'560001',country:'India'}, wishlist:['p1','p3'], createdAt: new Date().toISOString() },
  ],

  // ── init ────────────────────────────────────────────────────
  init() {
    if (!localStorage.getItem('siq_products')) {
      localStorage.setItem('siq_products', JSON.stringify(this.SEED_PRODUCTS));
    }
    if (!localStorage.getItem('siq_coupons')) {
      localStorage.setItem('siq_coupons', JSON.stringify(this.SEED_COUPONS));
    }
    if (!localStorage.getItem('siq_users')) {
      localStorage.setItem('siq_users', JSON.stringify(this.SEED_USERS));
    }
    if (!localStorage.getItem('siq_orders')) {
      localStorage.setItem('siq_orders', JSON.stringify([]));
    }
  },

  // ── CRUD helpers ────────────────────────────────────────────
  get(key)         { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } },
  set(key, val)    { localStorage.setItem(key, JSON.stringify(val)); },

  getProducts()    { return this.get('siq_products'); },
  getUsers()       { return this.get('siq_users'); },
  getOrders()      { return this.get('siq_orders'); },
  getCoupons()     { return this.get('siq_coupons'); },

  saveProducts(p)  { this.set('siq_products', p); },
  saveUsers(u)     { this.set('siq_users', u); },
  saveOrders(o)    { this.set('siq_orders', o); },
  saveCoupons(c)   { this.set('siq_coupons', c); },

  uid() { return '_' + Math.random().toString(36).slice(2,11); },
};
