import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, ShieldCheck, Truck, MessageCircle, ShoppingCart, Heart, Share2, ChevronRight } from 'lucide-react';

export const ProductDetail: React.FC = () => {
  const [activeImg, setActiveImg] = useState(0);
  const images = [
    "https://picsum.photos/seed/p1/800/800",
    "https://picsum.photos/seed/p2/800/800",
    "https://picsum.photos/seed/p3/800/800",
    "https://picsum.photos/seed/p4/800/800",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-8">
        <span>Home</span> <ChevronRight size={12} />
        <span>Electronics</span> <ChevronRight size={12} />
        <span className="text-gray-900 dark:text-gray-100 font-medium">Enterprise Innovation Solution</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden border dark:border-zinc-800 bg-white">
            <img 
              src={images[activeImg]} 
              alt="Main" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {images.map((img, i) => (
              <button 
                key={i}
                onClick={() => setActiveImg(i)}
                className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${activeImg === i ? 'border-primary-main scale-95' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img src={img} alt={`Thumb ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold mb-4">Enterprise Innovation Solution Model X-2026 Premium Edition</h1>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} className="fill-yellow-400 text-yellow-400" />)}
                <span className="text-sm font-bold ml-2">4.9</span>
              </div>
              <span className="text-sm text-gray-500">1.2k+ Orders</span>
              <span className="text-sm text-gray-500">85 Reviews</span>
            </div>
          </div>

          <div className="bg-gray-100 dark:bg-zinc-900 p-6 rounded-2xl">
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-xs text-gray-500 mb-1">10 - 99 pieces</div>
                <div className="text-2xl font-bold text-primary-main">$199.00</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">100 - 499 pieces</div>
                <div className="text-2xl font-bold text-primary-main">$179.00</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">500+ pieces</div>
                <div className="text-2xl font-bold text-primary-main">$149.00</div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold w-24">Color:</span>
              <div className="flex gap-2">
                {['#000', '#fff', '#FF6F00'].map(c => (
                  <button key={c} className="w-8 h-8 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold w-24">Quantity:</span>
              <div className="flex items-center border dark:border-zinc-800 rounded-lg overflow-hidden">
                <button className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-zinc-800">-</button>
                <input type="number" defaultValue={10} className="w-16 text-center bg-transparent focus:outline-none" />
                <button className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-zinc-800">+</button>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button className="flex-1 btn-primary flex items-center justify-center gap-2">
              <ShoppingCart size={20} />
              Start Order
            </button>
            <button className="flex-1 border-2 border-primary-main text-primary-main px-8 py-3 rounded-xl font-bold hover:bg-primary-main/5 flex items-center justify-center gap-2">
              <MessageCircle size={20} />
              Contact Supplier
            </button>
            <button className="p-3 border dark:border-zinc-800 rounded-xl hover:bg-gray-100 dark:hover:bg-zinc-900">
              <Heart size={20} />
            </button>
            <button className="p-3 border dark:border-zinc-800 rounded-xl hover:bg-gray-100 dark:hover:bg-zinc-900">
              <Share2 size={20} />
            </button>
          </div>

          <div className="pt-8 border-t dark:border-zinc-800 grid grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="text-green-500 shrink-0" />
              <div>
                <div className="text-sm font-bold">Trade Assurance</div>
                <p className="text-xs text-gray-500">Protects your Murikimpano orders from payment to delivery.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Truck className="text-blue-500 shrink-0" />
              <div>
                <div className="text-sm font-bold">Fast Shipping</div>
                <p className="text-xs text-gray-500">Delivery within 7-14 business days worldwide.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
