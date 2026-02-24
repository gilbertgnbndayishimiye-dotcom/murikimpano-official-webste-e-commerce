import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Filter, ChevronDown, Grid, List, Star } from 'lucide-react';

const categories = ["Electronics", "Fashion", "Home", "Industrial", "Beauty", "Sports"];
const suppliers = ["Verified", "Trade Assurance", "Ready to Ship"];

export const Marketplace: React.FC = () => {
  const [view, setView] = useState<'grid' | 'list'>('grid');

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex gap-8">
      {/* Sidebar Filters */}
      <aside className="w-64 shrink-0 hidden lg:block">
        <div className="space-y-8">
          <div>
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Filter size={18} className="text-primary-main" />
              Categories
            </h3>
            <div className="space-y-2">
              {categories.map(cat => (
                <label key={cat} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary-main">
                  <input type="checkbox" className="rounded border-gray-300 text-primary-main focus:ring-primary-main" />
                  {cat}
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4">Supplier Types</h3>
            <div className="space-y-2">
              {suppliers.map(type => (
                <label key={type} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary-main">
                  <input type="checkbox" className="rounded border-gray-300 text-primary-main focus:ring-primary-main" />
                  {type}
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4">Price Range</h3>
            <div className="flex gap-2">
              <input type="number" placeholder="Min" className="w-full px-3 py-1.5 rounded border dark:bg-zinc-900 dark:border-zinc-800 text-sm" />
              <input type="number" placeholder="Max" className="w-full px-3 py-1.5 rounded border dark:bg-zinc-900 dark:border-zinc-800 text-sm" />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        {/* Toolbar */}
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl shadow-sm border dark:border-zinc-800 mb-6 flex justify-between items-center">
          <div className="flex items-center gap-4 text-sm">
            <span className="text-gray-500">Sort by:</span>
            <button className="font-medium flex items-center gap-1">Best Match <ChevronDown size={14} /></button>
            <button className="text-gray-500 hover:text-primary-main">Price</button>
            <button className="text-gray-500 hover:text-primary-main">Newest</button>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setView('grid')}
              className={`p-2 rounded ${view === 'grid' ? 'bg-primary-main/10 text-primary-main' : 'text-gray-400'}`}
            >
              <Grid size={18} />
            </button>
            <button 
              onClick={() => setView('list')}
              className={`p-2 rounded ${view === 'list' ? 'bg-primary-main/10 text-primary-main' : 'text-gray-400'}`}
            >
              <List size={18} />
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className={`grid ${view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'} gap-6`}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <motion.div 
              key={i}
              layout
              className={`bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-sm border dark:border-zinc-800 group cursor-pointer ${view === 'list' ? 'flex gap-6 p-4' : ''}`}
            >
              <div className={`${view === 'list' ? 'w-48 h-48' : 'aspect-square'} relative overflow-hidden rounded-xl`}>
                <img 
                  src={`https://picsum.photos/seed/${i + 200}/400/400`} 
                  alt="Product" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className={`p-4 ${view === 'list' ? 'flex-1 flex flex-col justify-between' : ''}`}>
                <div>
                  <h3 className="text-sm font-medium line-clamp-2 mb-2 group-hover:text-primary-main transition-colors">Enterprise Innovation Solution Model X-{i}</h3>
                  <div className="flex items-center gap-1 mb-2">
                    <Star size={14} className="fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-bold">4.8</span>
                    <span className="text-xs text-gray-400">(120 reviews)</span>
                  </div>
                  <div className="text-xl font-bold text-primary-main">$129.00 - $199.00</div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-gray-500">Min. Order: 5 units</span>
                  <button className="text-primary-main text-sm font-bold hover:underline">Contact Supplier</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-12 flex justify-center gap-2">
          {[1, 2, 3, 4].map(p => (
            <button 
              key={p}
              className={`w-10 h-10 rounded-lg flex items-center justify-center font-medium transition-colors ${p === 1 ? 'bg-primary-main text-white' : 'bg-white dark:bg-zinc-900 border dark:border-zinc-800 hover:border-primary-main'}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
