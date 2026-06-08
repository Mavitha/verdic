import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, User, X, Plus, Minus, ArrowRight, Star } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

// --- MOCK DATA ---
const mockProducts = [
  { id: 1, name: 'Luminous C-Serum', category: 'Serums', price: 85, originalPrice: 110, rating: 4.9, reviewsCount: 342, isBestseller: true, isLowStock: false, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop' },
  { id: 2, name: 'Advanced Night Repair', category: 'Serums', price: 120, rating: 4.8, reviewsCount: 890, isBestseller: true, isLowStock: true, image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop' },
  { id: 3, name: 'Peptide Firming Elixir', category: 'Serums', price: 95, rating: 4.7, reviewsCount: 156, isBestseller: false, isLowStock: false, image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=800&auto=format&fit=crop' },
  { id: 4, name: 'Hyaluronic Acid Booster', category: 'Serums', price: 65, originalPrice: 80, rating: 4.6, reviewsCount: 420, isBestseller: false, isLowStock: false, image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=800&auto=format&fit=crop' },
  
  { id: 5, name: 'Purifying Clay Cleanser', category: 'Cleansers', price: 45, rating: 4.8, reviewsCount: 211, isBestseller: false, isLowStock: false, image: '/product_serum.png' },
  { id: 6, name: 'Gentle Milk Wash', category: 'Cleansers', price: 38, originalPrice: 45, rating: 4.5, reviewsCount: 124, isBestseller: true, isLowStock: false, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop' },
  { id: 7, name: 'Enzyme Exfoliating Balm', category: 'Cleansers', price: 52, rating: 4.9, reviewsCount: 305, isBestseller: false, isLowStock: true, image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop' },
  { id: 8, name: 'Micellar Water', category: 'Cleansers', price: 28, rating: 4.4, reviewsCount: 98, isBestseller: false, isLowStock: false, image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=800&auto=format&fit=crop' },

  { id: 9, name: 'Rich Ceramide Cream', category: 'Moisturizers', price: 75, rating: 4.8, reviewsCount: 512, isBestseller: true, isLowStock: false, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop' },
  { id: 10, name: 'Daily Defense Lotion SPF 50', category: 'Moisturizers', price: 55, rating: 4.6, reviewsCount: 410, isBestseller: false, isLowStock: false, image: 'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=800&auto=format&fit=crop' },
  { id: 11, name: 'Overnight Recovery Mask', category: 'Moisturizers', price: 82, originalPrice: 95, rating: 4.9, reviewsCount: 275, isBestseller: true, isLowStock: false, image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop' },
  { id: 12, name: 'Water Cream Hydrator', category: 'Moisturizers', price: 60, rating: 4.7, reviewsCount: 180, isBestseller: false, isLowStock: true, image: 'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=800&auto=format&fit=crop' },
];

const categories = ['All', 'Serums', 'Cleansers', 'Moisturizers'];

const testimonials = [
  { id: 1, name: 'Sarah M.', quote: "This serum completely transformed my skin texture in just two weeks. Absolute magic.", rating: 5 },
  { id: 2, name: 'Elena R.', quote: "The richest, most hydrating cream I've ever used. My winter skin is saved.", rating: 5 },
  { id: 3, name: 'Jessica T.', quote: "Finally a cleanser that removes makeup without stripping. My holy grail.", rating: 5 },
];

const journalArticles = [
  { id: 1, title: 'The Ultimate Guide to Skin Barrier Repair', category: 'Education', image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=600&auto=format&fit=crop' },
  { id: 2, title: 'Morning vs Night: Layering Active Ingredients', category: 'Routines', image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=600&auto=format&fit=crop' },
  { id: 3, title: 'Why Peptides are the Future of Skincare', category: 'Science', image: 'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?q=80&w=600&auto=format&fit=crop' },
];

// --- COMPONENTS ---

const Marquee = () => {
  return (
    <div className="bg-zinc-950 text-white overflow-hidden py-2 whitespace-nowrap">
      <motion.div
        className="inline-block"
        animate={{ x: [0, -1035] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
      >
        <span className="mx-4 text-xs tracking-widest uppercase font-medium">100% Cruelty Free</span>
        <span className="mx-4 text-xs tracking-widest uppercase font-medium">•</span>
        <span className="mx-4 text-xs tracking-widest uppercase font-medium">Dermatologist Tested</span>
        <span className="mx-4 text-xs tracking-widest uppercase font-medium">•</span>
        <span className="mx-4 text-xs tracking-widest uppercase font-medium">30-Day Guarantee</span>
        <span className="mx-4 text-xs tracking-widest uppercase font-medium">•</span>
        <span className="mx-4 text-xs tracking-widest uppercase font-medium">Free Shipping Over $100</span>
        <span className="mx-4 text-xs tracking-widest uppercase font-medium">•</span>
        {/* Repeat for seamless loop */}
        <span className="mx-4 text-xs tracking-widest uppercase font-medium">100% Cruelty Free</span>
        <span className="mx-4 text-xs tracking-widest uppercase font-medium">•</span>
        <span className="mx-4 text-xs tracking-widest uppercase font-medium">Dermatologist Tested</span>
        <span className="mx-4 text-xs tracking-widest uppercase font-medium">•</span>
        <span className="mx-4 text-xs tracking-widest uppercase font-medium">30-Day Guarantee</span>
        <span className="mx-4 text-xs tracking-widest uppercase font-medium">•</span>
        <span className="mx-4 text-xs tracking-widest uppercase font-medium">Free Shipping Over $100</span>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [scrolled, setScrolled] = useState(false);

  // Handle sticky nav blur
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateQuantity = (id, delta) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const freeShippingThreshold = 100;
  const progressToFreeShipping = Math.min((cartTotal / freeShippingThreshold) * 100, 100);

  const filteredProducts = activeCategory === 'All' 
    ? mockProducts 
    : mockProducts.filter(p => p.category === activeCategory);

  const navLinks = [
    { label: 'Shop', href: '#shop' },
    { label: 'About', href: '#about' },
    { label: 'Journal', href: '#journal' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen relative font-sans text-zinc-950 bg-stone-50">
      <Marquee />

      {/* --- ADVANCED STICKY NAVIGATION --- */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md border-b border-zinc-200 shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex-1 flex items-center gap-8">
            <h1 className="text-2xl font-bold tracking-tighter cursor-pointer" onClick={(e) => handleSmoothScroll(e, '#top')}>RADIANCE</h1>
            <nav className="hidden md:flex gap-6">
              {navLinks.map(link => (
                <a 
                  key={link.label} 
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className="text-sm font-medium text-zinc-600 hover:text-zinc-950 transition relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-zinc-950 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>
          </div>
          
          <div className="flex items-center gap-6">
            <button className="text-zinc-950 hover:opacity-70 transition"><Search size={20} /></button>
            <button className="text-zinc-950 hover:opacity-70 transition hidden md:block"><User size={20} /></button>
            <button 
              className="text-zinc-950 hover:opacity-70 transition relative"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <motion.div 
                  initial={{ scale: 0 }} 
                  animate={{ scale: 1 }} 
                  key={cartCount}
                  className="absolute -top-2 -right-2 bg-rose-200 text-zinc-950 text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center"
                >
                  {cartCount}
                </motion.div>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section id="top" className="max-w-7xl mx-auto px-6 py-12 md:py-20 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-8 z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
              Clinical Precision.<br/>Luminous Results.
            </h2>
            <p className="mt-6 text-lg text-zinc-500 max-w-md">
              Formulated by top dermatologists, our potent serums and rich creams deliver visible transformations without compromise.
            </p>
          </motion.div>
          <motion.button 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.4 }}
            onClick={(e) => handleSmoothScroll(e, '#shop')}
            className="group flex items-center gap-3 bg-zinc-950 text-white px-8 py-4 rounded-full font-medium hover:bg-zinc-800 transition cursor-pointer"
          >
            Explore Collection
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>
        
        <div className="flex-1 w-full h-[500px] md:h-[600px] relative">
          <motion.img 
            animate={{ y: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            src="https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=800&auto=format&fit=crop" 
            alt="Premium Skincare" 
            className="absolute inset-0 w-full h-full object-cover rounded-[2rem] shadow-2xl"
          />
        </div>
      </section>

      {/* --- INTERACTIVE PRODUCT GRID --- */}
      <section id="shop" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <h3 className="text-3xl font-bold tracking-tight">The Essentials</h3>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                  activeCategory === cat 
                    ? 'bg-zinc-950 text-white' 
                    : 'bg-white text-zinc-600 hover:bg-zinc-100 border border-zinc-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          <AnimatePresence>
            {filteredProducts.map(product => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={product.id}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-100 mb-4">
                  {/* Badges */}
                  <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
                    {product.isBestseller && (
                      <span className="bg-zinc-950 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">Best Seller</span>
                    )}
                    {product.originalPrice && (
                      <span className="bg-rose-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">Sale</span>
                    )}
                  </div>
                  
                  {/* Image */}
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Quick Add Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <button 
                      onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                      className="w-full bg-white/90 backdrop-blur-sm text-zinc-950 font-medium py-3 rounded-xl shadow-lg hover:bg-zinc-950 hover:text-white transition"
                    >
                      Quick Add
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-semibold text-zinc-900">{product.name}</h4>
                    <div className="flex items-center gap-1">
                      <span className="text-zinc-900 font-medium">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-zinc-400 line-through text-sm">${product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span className="flex items-center text-amber-500">
                      {'★'.repeat(Math.floor(product.rating))}
                      <span className="text-zinc-300">{'★'.repeat(5 - Math.floor(product.rating))}</span>
                    </span>
                    <span>({product.reviewsCount})</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* --- THE SCIENCE (ABOUT) SECTION --- */}
      <section id="about" className="bg-zinc-950 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <img 
              src="/hero_skincare.png"
              alt="Laboratory aesthetic" 
              className="w-full h-[600px] object-cover rounded-3xl opacity-90"
            />
          </div>
          <div className="flex-1 space-y-8">
            <h3 className="text-sm font-bold tracking-widest text-zinc-400 uppercase">The Science</h3>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">Radiance through rigorous clinical testing.</h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              We believe in transparency. Every product is engineered in our Swiss laboratories, utilizing potent active ingredients like encapsulated Retinol, pure L-Ascorbic Acid, and multi-weight Hyaluronic Acid to deliver cellular-level transformations without compromising your skin barrier.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-6 border-t border-zinc-800">
              <div>
                <h4 className="font-bold text-xl mb-2">98%</h4>
                <p className="text-sm text-zinc-500">Saw improved skin texture in 14 days.</p>
              </div>
              <div>
                <h4 className="font-bold text-xl mb-2">0%</h4>
                <p className="text-sm text-zinc-500">Parabens, sulfates, or artificial fragrances.</p>
              </div>
            </div>
            <button className="text-white border-b border-white pb-1 font-medium hover:text-zinc-300 hover:border-zinc-300 transition">
              Read Our Full Manifesto
            </button>
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS SECTION --- */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold tracking-tight text-center mb-16">Results You Can See</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map(test => (
              <div key={test.id} className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 flex flex-col items-center text-center">
                <div className="flex text-amber-500 mb-4">
                  {[...Array(test.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-lg font-medium text-zinc-800 mb-6 flex-1">"{test.quote}"</p>
                <p className="text-sm font-bold text-zinc-500">— {test.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- JOURNAL SECTION --- */}
      <section id="journal" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h3 className="text-3xl font-bold tracking-tight">The Journal</h3>
              <p className="text-zinc-500 mt-2">Expert advice, routines, and skincare education.</p>
            </div>
            <button className="hidden md:block font-medium border-b border-zinc-950 pb-1 hover:text-zinc-600 hover:border-zinc-600 transition">
              View All Articles
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {journalArticles.map(article => (
              <div key={article.id} className="group cursor-pointer">
                <div className="overflow-hidden rounded-2xl mb-6 aspect-video">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">{article.category}</p>
                <h4 className="text-xl font-bold group-hover:text-zinc-600 transition">{article.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER SECTION --- */}
      <footer id="contact" className="bg-zinc-950 text-zinc-400 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-zinc-800 pb-16 mb-8">
          
          {/* Brand & Newsletter */}
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold tracking-tighter text-white">RADIANCE</h2>
            <p className="max-w-md">Join our inner circle for exclusive access to new drops, clinical trials, and expert skincare advice.</p>
            <div className="flex max-w-md">
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 bg-transparent border-b border-zinc-700 px-0 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-white transition"
              />
              <button className="border-b border-white px-4 py-3 text-white font-medium hover:text-zinc-300 transition">
                Subscribe
              </button>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="text-white font-bold mb-6">Shop</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-white transition">All Products</a></li>
              <li><a href="#" className="hover:text-white transition">Best Sellers</a></li>
              <li><a href="#" className="hover:text-white transition">Build a Routine</a></li>
              <li><a href="#" className="hover:text-white transition">Gift Cards</a></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Clinical Results</a></li>
              <li><a href="#" className="hover:text-white transition">Contact & FAQ</a></li>
              <li><a href="#" className="hover:text-white transition">Returns Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; 2026 Radiance Skincare. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Instagram</a>
            <a href="#" className="hover:text-white transition">TikTok</a>
          </div>
        </div>
      </footer>

      {/* --- FUNCTIONAL CART DRAWER --- */}
      <AnimatePresence>
        {cartOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 bg-zinc-950/40 backdrop-blur-sm z-50"
            />
            
            {/* Drawer */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-50 shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
                <h2 className="text-xl font-bold">Your Bag ({cartCount})</h2>
                <button onClick={() => setCartOpen(false)} className="p-2 hover:bg-zinc-100 rounded-full transition">
                  <X size={20} />
                </button>
              </div>

              {/* Free Shipping Progress */}
              <div className="p-6 bg-stone-50 border-b border-zinc-100">
                <p className="text-sm font-medium mb-3">
                  {cartTotal >= freeShippingThreshold 
                    ? "✨ You've unlocked free shipping!" 
                    : `Add $${(freeShippingThreshold - cartTotal).toFixed(2)} more to unlock free shipping!`}
                </p>
                <div className="h-2 w-full bg-zinc-200 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progressToFreeShipping}%` }}
                    className="h-full bg-zinc-950"
                  />
                </div>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-zinc-400">
                    <ShoppingBag size={48} className="mb-4 opacity-50" />
                    <p>Your bag is empty.</p>
                  </div>
                ) : (
                  cartItems.map(item => (
                    <div key={item.id} className="flex gap-4">
                      <img src={item.image} alt={item.name} className="w-20 h-24 object-cover rounded-lg" />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-semibold text-sm">{item.name}</h4>
                          <p className="text-zinc-500 text-xs mt-1">{item.category}</p>
                        </div>
                        <div className="flex justify-between items-end">
                          <div className="flex items-center border border-zinc-200 rounded-full">
                            <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-zinc-100 rounded-full"><Minus size={14} /></button>
                            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-zinc-100 rounded-full"><Plus size={14} /></button>
                          </div>
                          <p className="font-semibold">${item.price * item.quantity}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-zinc-100 bg-white">
                  <div className="flex justify-between mb-4 text-lg font-bold">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <button className="w-full bg-zinc-950 text-white py-4 rounded-full font-medium hover:bg-zinc-800 transition flex justify-center items-center gap-2">
                    Proceed to Secure Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <Analytics />
    </div>
  );
}
