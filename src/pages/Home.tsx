import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

const categories = [
  "Consumer Electronics",
  "Apparel",
  "Vehicles & Accessories",
  "Home & Garden",
  "Machinery",
  "Beauty & Personal Care",
  "Sports & Entertainment",
  "Packaging & Printing",
  "Mother, Kids & Toys",
  "Jewelry, Eyewear & Watches"
];

export const Home: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex gap-6 h-[450px]">
        {/* Sidebar Categories */}
        <div className="hidden lg:block w-64 bg-white dark:bg-zinc-900 rounded-xl shadow-sm border dark:border-zinc-800 overflow-hidden">
          <div className="p-4 font-bold border-b dark:border-zinc-800 text-sm uppercase tracking-wider">My Markets</div>
          <div className="py-2">
            {categories.map((cat, i) => (
              <div key={i} className="px-4 py-2.5 text-sm hover:bg-primary-main/10 hover:text-primary-main cursor-pointer flex justify-between items-center transition-colors">
                {cat}
                <ChevronRight size={14} />
              </div>
            ))}
          </div>
        </div>

        {/* Hero Banner */}
        <div className="flex-1 relative rounded-2xl overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-linear-to-r from-black/60 to-transparent z-10" />
          <img 
            src="https://picsum.photos/seed/tech/1200/600" 
            alt="Hero" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 z-20 p-12 flex flex-col justify-center max-w-xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-primary-main font-bold tracking-widest uppercase text-sm mb-4"
            >
              Innovation Hub
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white text-5xl font-bold leading-tight mb-6"
            >
              Empowering Digital Solutions for Africa
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-white/80 text-lg mb-8"
            >
              Discover the latest in technology, modern online services, and innovative products tailored for your growth.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="flex gap-4"
            >
              <button className="btn-primary">Source Now</button>
              <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-2 rounded-lg font-medium hover:bg-white/20 transition-all">Learn More</button>
            </motion.div>
          </div>
        </div>

        {/* Right Promo */}
        <div className="hidden xl:flex w-72 flex-col gap-4">
          <div className="flex-1 bg-linear-to-br from-primary-dark to-primary-accent rounded-2xl p-6 text-white flex flex-col justify-between shadow-lg">
            <div>
              <h3 className="font-bold text-xl mb-2">New User Offer</h3>
              <p className="text-white/80 text-sm">Get up to $50 off on your first order with Trade Assurance.</p>
            </div>
            <button className="bg-white text-primary-main py-2 rounded-lg font-bold text-sm hover:bg-gray-100 transition-colors">Claim Now</button>
          </div>
          <div className="flex-1 bg-zinc-900 rounded-2xl p-6 text-white flex flex-col justify-between shadow-lg border border-zinc-800">
            <div>
              <h3 className="font-bold text-xl mb-2">Sell on MIH</h3>
              <p className="text-white/80 text-sm">Reach millions of buyers worldwide with our enterprise platform.</p>
            </div>
            <button className="bg-primary-main text-white py-2 rounded-lg font-bold text-sm hover:bg-primary-dark transition-colors">Start Selling</button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
        {[
          { label: 'Active Buyers', value: '10M+' },
          { label: 'Suppliers', value: '200k+' },
          { label: 'Product Categories', value: '40+' },
          { label: 'Countries Served', value: '190+' },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm border dark:border-zinc-800 text-center">
            <div className="text-3xl font-bold text-primary-main mb-1">{stat.value}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Product Grid Placeholder */}
      <div className="mt-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold">Recommended for You</h2>
            <p className="text-gray-500 text-sm">Based on your browsing history</p>
          </div>
          <button className="text-primary-main font-medium hover:underline flex items-center gap-1">
            View All <ChevronRight size={16} />
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-sm border dark:border-zinc-800 group cursor-pointer"
            >
              <div className="aspect-square relative overflow-hidden">
                <img 
                  src={`https://picsum.photos/seed/${i + 100}/400/400`} 
                  alt="Product" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2 left-2 bg-primary-main text-white text-[10px] font-bold px-2 py-1 rounded">HOT</div>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-medium line-clamp-2 mb-2 group-hover:text-primary-main transition-colors">High-Quality Innovation Product Model {i}</h3>
                <div className="text-lg font-bold text-primary-main">$29.99 - $49.99</div>
                <div className="text-xs text-gray-500 mt-1">Min. Order: 10 pieces</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
