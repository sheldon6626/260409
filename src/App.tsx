import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Leaf, Droplet, FlaskConical, Factory, ArrowRight, Search, Globe, Menu } from 'lucide-react';

const categories = [
  {
    id: 'mint',
    title: "MINT & FLAGSHIPS",
    subtitle: "薄荷与旗舰系列",
    icon: <Leaf className="w-5 h-5" />,
    color: "group-hover:text-emerald-600",
    bgHover: "hover:bg-emerald-50",
    items: [
      { name: "Natural Menthol Crystals", cnName: "天然薄荷脑", desc: "Pure cooling sensation for premium applications." },
      { name: "Peppermint Oil (DMO)", cnName: "脱脑薄荷油", desc: "Dementholized oil with rich minty aroma." },
      { name: "Mentha Piperita Oil", cnName: "胡椒薄荷油", desc: "High-quality essential oil from Mentha Piperita." }
    ]
  },
  {
    id: 'oils',
    title: "NATURAL OILS",
    subtitle: "天然油脂系列",
    icon: <Droplet className="w-5 h-5" />,
    color: "group-hover:text-green-600",
    bgHover: "hover:bg-green-50",
    items: [
      { name: "Natural Plant Essential Oil", cnName: "天然植物精油", desc: "100% pure botanical extracts." },
      { name: "Natural Whole Grass Essential", cnName: "全草类精油", desc: "Distilled from whole aromatic grasses." },
      { name: "Natural Fruit Oil", cnName: "天然果油", desc: "Cold-pressed oils from fresh fruits." }
    ]
  },
  {
    id: 'extracts',
    title: "EXTRACTS & LABS",
    subtitle: "提取物与实验室系列",
    icon: <FlaskConical className="w-5 h-5" />,
    color: "group-hover:text-teal-600",
    bgHover: "hover:bg-teal-50",
    items: [
      { name: "Extract & Fluid Extract", cnName: "提取物与流浸膏", desc: "Concentrated active ingredients." },
      { name: "Raw Material Intermediates", cnName: "原料中间体", desc: "High-purity precursors for synthesis." }
    ]
  },
  {
    id: 'industrial',
    title: "INDUSTRIAL SERIES",
    subtitle: "工业系列",
    icon: <Factory className="w-5 h-5" />,
    color: "group-hover:text-cyan-600",
    bgHover: "hover:bg-cyan-50",
    items: [
      { name: "Chemical Cleaning Solvent", cnName: "化学清洗溶剂", desc: "Industrial-grade cleaning solutions." },
      { name: "Alcohol Aldehyde Ketone", cnName: "醇醛酮类", desc: "Essential chemical building blocks." }
    ]
  }
];

export default function App() {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans text-gray-900">
      {/* Navigation Bar */}
      <nav className="relative z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
                <Leaf className="w-6 h-6" />
              </div>
              <div>
                <span className="font-bold text-xl tracking-tight text-gray-900 block leading-none">NATURE</span>
                <span className="text-[10px] uppercase tracking-widest text-emerald-600 font-semibold">Chemicals</span>
              </div>
            </div>

            {/* Main Menu */}
            <div className="hidden md:flex items-center space-x-8 h-full">
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors">Home</a>
              
              {/* Products Dropdown Trigger */}
              <div 
                className="h-full flex items-center"
                onMouseEnter={() => setIsMegaMenuOpen(true)}
                onMouseLeave={() => setIsMegaMenuOpen(false)}
              >
                <button className={`flex items-center gap-1 text-sm font-medium transition-colors h-full ${isMegaMenuOpen ? 'text-emerald-600' : 'text-gray-600 hover:text-emerald-600'}`}>
                  Products & Solutions
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Mega Menu */}
                <AnimatePresence>
                  {isMegaMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute top-20 left-1/2 -translate-x-1/2 w-[1100px] bg-white rounded-b-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden"
                    >
                      <div className="grid grid-cols-4 divide-x divide-gray-50/80 bg-gray-50/30">
                        {categories.map((category) => (
                          <div key={category.id} className="p-6 group flex flex-col h-full">
                            {/* Category Header */}
                            <div className="flex items-center gap-3 mb-6">
                              <div className={`p-2.5 rounded-xl bg-white shadow-sm border border-gray-100 text-gray-400 transition-colors duration-300 ${category.color.replace('text-', 'bg-').replace('600', '50')} ${category.color}`}>
                                {category.icon}
                              </div>
                              <div>
                                <h3 className="font-bold text-sm text-gray-900 group-hover:text-emerald-600 transition-colors">
                                  {category.title}
                                </h3>
                                <p className="text-[11px] text-gray-500 mt-0.5 font-medium">{category.subtitle}</p>
                              </div>
                            </div>

                            {/* Product List */}
                            <ul className="space-y-2 flex-grow">
                              {category.items.map((item, idx) => (
                                <motion.li 
                                  key={idx}
                                  whileHover={{ x: 6, scale: 1.02 }}
                                  className="block cursor-pointer p-3 -mx-3 rounded-xl hover:bg-white hover:shadow-sm transition-all duration-300 border border-transparent hover:border-emerald-100/50 group/item"
                                >
                                  <div className="flex flex-col">
                                    <span className="text-sm font-bold text-gray-800 group-hover/item:text-emerald-600 transition-colors">
                                      {item.name}
                                    </span>
                                    <span className="text-[11px] font-medium text-emerald-600/70 mb-1">{item.cnName}</span>
                                    <span className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                                      {item.desc}
                                    </span>
                                  </div>
                                </motion.li>
                              ))}
                            </ul>
                            
                            {/* View All Link */}
                            <div className="mt-6 pt-4 border-t border-gray-100/80">
                              <a href="#" className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors group/link">
                                Explore All
                                <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      {/* Bottom Banner */}
                      <div className="bg-emerald-50/80 p-4 px-8 flex justify-between items-center border-t border-emerald-100/50">
                        <div className="flex items-center gap-3 text-sm font-medium text-emerald-800">
                          <span className="flex h-2.5 w-2.5 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                          </span>
                          Download our latest 2026 comprehensive product catalog
                        </div>
                        <button className="text-xs font-bold bg-white text-emerald-700 px-5 py-2.5 rounded-full shadow-sm hover:shadow-md hover:-translate-y-0.5 border border-emerald-100 transition-all">
                          Download PDF
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a href="#" className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors">About Us</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors">Sustainability</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors">Contact</a>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-400 hover:text-emerald-600 transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-emerald-600 transition-colors">
                <Globe className="w-5 h-5" />
              </button>
              <button className="hidden md:block bg-emerald-600 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-emerald-700 transition-colors shadow-md shadow-emerald-600/20 hover:shadow-lg hover:-translate-y-0.5 transform duration-200">
                Get a Quote
              </button>
              <button className="md:hidden p-2 text-gray-600">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section (Just for context) */}
      <main className="relative h-[calc(100vh-80px)] overflow-hidden bg-emerald-950">
        <div className="absolute inset-0 opacity-30 mix-blend-overlay">
          <img 
            src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2000&auto=format&fit=crop" 
            alt="Mint leaves" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-900/90 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="inline-block py-1.5 px-4 rounded-full bg-emerald-800/50 border border-emerald-500/30 text-emerald-300 text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-md shadow-sm">
                Premium Quality Extracts
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
                Nature's Essence, <br/>
                <span className="text-emerald-400">Perfected by Science.</span>
              </h1>
              <p className="text-lg text-emerald-100/80 mb-10 max-w-xl leading-relaxed font-medium">
                Global supplier of premium mint products, natural essential oils, and high-purity chemical intermediates.
              </p>
              <div className="flex gap-4">
                <button className="bg-emerald-500 text-white px-8 py-4 rounded-full font-bold hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/25 hover:-translate-y-0.5 duration-200">
                  Explore Products
                </button>
                <button className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-colors backdrop-blur-md hover:-translate-y-0.5 duration-200">
                  Our Facilities
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
