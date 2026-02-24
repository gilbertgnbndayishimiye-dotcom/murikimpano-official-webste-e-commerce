import React from 'react';
import { useTranslation } from 'react-i18next';
import { Search, ShoppingCart, User, Globe, Moon, Sun, Menu, ChevronDown, CreditCard } from 'lucide-react';
import { currencies } from '../constants';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  language: string;
  setLanguage: (lang: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ darkMode, toggleDarkMode, language, setLanguage }) => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lang: string) => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Bar */}
      <div className="bg-gray-100 dark:bg-zinc-900 py-1 text-xs text-gray-600 dark:text-gray-400 border-b dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex gap-4">
            <span className="hover:text-primary-main cursor-pointer">Help Center</span>
            <span className="hover:text-primary-main cursor-pointer">Become a Supplier</span>
          </div>
          <div className="flex gap-4 items-center">
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-primary-main">
                <Globe size={14} />
                {language.toUpperCase()} / {currencies[language]?.code}
                <ChevronDown size={12} />
              </button>
              <div className="absolute right-0 mt-1 hidden group-hover:block bg-white dark:bg-zinc-800 shadow-xl rounded-lg p-2 min-w-[120px] border dark:border-zinc-700">
                {['en', 'rn', 'fr', 'rw', 'zh', 'sw'].map(lang => (
                  <button 
                    key={lang}
                    onClick={() => changeLanguage(lang)}
                    className="block w-full text-left px-3 py-1 hover:bg-primary-main/10 rounded"
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            <button onClick={toggleDarkMode} className="p-1 hover:text-primary-main">
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white dark:bg-zinc-950 border-b dark:border-zinc-800 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-8">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 cursor-pointer group">
            <div className="w-10 h-10 bg-linear-to-br from-primary-dark to-primary-accent rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-105 transition-transform">
              M
            </div>
            <span className="hidden md:block font-bold text-xl tracking-tighter bg-linear-to-r from-primary-dark to-primary-accent bg-clip-text text-transparent">
              Murikimpano
            </span>
          </a>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl relative">
            <div className="flex">
              <input
                type="text"
                placeholder={t('search_placeholder')}
                className="w-full pl-4 pr-12 py-2.5 rounded-l-full border-2 border-primary-main focus:outline-none dark:bg-zinc-900 dark:border-primary-dark"
              />
              <a href="/marketplace" className="bg-primary-main hover:bg-primary-dark text-white px-8 rounded-r-full transition-colors flex items-center justify-center">
                <Search size={20} />
              </a>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-6">
            <a href="/payments" className="hidden lg:flex flex-col items-center cursor-pointer hover:text-primary-main group">
              <CreditCard size={24} />
              <span className="text-xs mt-1">Payments</span>
            </a>
            <a href="/admin" className="flex flex-col items-center cursor-pointer hover:text-primary-main group">
              <User size={24} />
              <span className="text-xs mt-1">{t('sign_in')}</span>
            </a>
            <div className="flex flex-col items-center cursor-pointer hover:text-primary-main relative group">
              <ShoppingCart size={24} />
              <span className="text-xs mt-1">{t('cart')}</span>
              <span className="absolute -top-1 -right-1 bg-primary-main text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white dark:bg-zinc-950 border-b dark:border-zinc-800 py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-8 text-sm font-medium">
          <div className="flex items-center gap-2 cursor-pointer hover:text-primary-main">
            <Menu size={18} />
            {t('categories')}
          </div>
          <div className="flex gap-6 text-gray-600 dark:text-gray-400">
            <span className="hover:text-primary-main cursor-pointer">Ready to Ship</span>
            <span className="hover:text-primary-main cursor-pointer">Personal Protective Equipment</span>
            <span className="hover:text-primary-main cursor-pointer">Trade Shows</span>
            <span className="hover:text-primary-main cursor-pointer">Buyer Central</span>
            <span className="hover:text-primary-main cursor-pointer">Sell on Murikimpano</span>
          </div>
        </div>
      </div>
    </header>
  );
};
