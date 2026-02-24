import React from 'react';
import { useTranslation } from 'react-i18next';
import { CreditCard, Landmark, Smartphone, MessageCircle } from 'lucide-react';

export const PaymentMethods: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8 text-center">Payment Methods</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Crypto */}
        <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-xl border dark:border-zinc-800 text-center">
          <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/20 rounded-2xl flex items-center justify-center text-orange-600 mx-auto mb-6">
            <CreditCard size={32} />
          </div>
          <h3 className="text-xl font-bold mb-4">Cryptocurrency</h3>
          <p className="text-sm text-gray-500 mb-6">Secure payments via BTC, USDT, or ETH.</p>
          <div className="bg-gray-50 dark:bg-zinc-800 p-4 rounded-xl text-sm mb-6">
            Contact admin for wallet address
          </div>
          <button className="w-full btn-primary flex items-center justify-center gap-2">
            <MessageCircle size={18} />
            Contact WhatsApp
          </button>
        </div>

        {/* Bank Transfer */}
        <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-xl border dark:border-zinc-800 text-center">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-6">
            <Landmark size={32} />
          </div>
          <h3 className="text-xl font-bold mb-4">Bank Transfer</h3>
          <p className="text-sm text-gray-500 mb-6">Direct deposit to our corporate account.</p>
          <div className="bg-gray-50 dark:bg-zinc-800 p-4 rounded-xl text-left space-y-2">
            <div className="text-xs font-bold text-gray-400 uppercase">COOPEC Account</div>
            <div className="text-lg font-mono font-bold">59654</div>
          </div>
        </div>

        {/* Mobile Transfer */}
        <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-xl border dark:border-zinc-800 text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-2xl flex items-center justify-center text-green-600 mx-auto mb-6">
            <Smartphone size={32} />
          </div>
          <h3 className="text-xl font-bold mb-4">Mobile Transfer</h3>
          <p className="text-sm text-gray-500 mb-6">Fast payments via Lumicash.</p>
          <div className="bg-gray-50 dark:bg-zinc-800 p-4 rounded-xl text-left space-y-2">
            <div className="text-xs font-bold text-gray-400 uppercase">Lumicash Number</div>
            <div className="text-lg font-mono font-bold">+257 68 519 434</div>
          </div>
        </div>
      </div>

      <div className="mt-12 bg-primary-main/5 border border-primary-main/20 p-6 rounded-2xl">
        <h4 className="font-bold mb-2">How it works:</h4>
        <ol className="list-decimal list-inside text-sm space-y-2 text-gray-600 dark:text-gray-400">
          <li>Choose your preferred payment method from above.</li>
          <li>Make the transfer and take a screenshot of the confirmation.</li>
          <li>Upload the payment proof in your order dashboard.</li>
          <li>Our team will verify and process your order within 24 hours.</li>
        </ol>
      </div>
    </div>
  );
};
