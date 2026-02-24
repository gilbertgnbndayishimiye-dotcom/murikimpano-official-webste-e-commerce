import React from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-zinc-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* About */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-primary-main rounded-lg flex items-center justify-center text-white font-bold">M</div>
            <span className="text-white font-bold text-xl">Murikimpano</span>
          </div>
          <p className="text-sm leading-relaxed mb-6">
            {t('footer_about')}
          </p>
          <div className="flex gap-4">
            <Facebook size={20} className="hover:text-primary-main cursor-pointer" />
            <Twitter size={20} className="hover:text-primary-main cursor-pointer" />
            <Instagram size={20} className="hover:text-primary-main cursor-pointer" />
            <Linkedin size={20} className="hover:text-primary-main cursor-pointer" />
          </div>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="text-white font-bold mb-6">Customer Service</h3>
          <ul className="space-y-4 text-sm">
            <li className="hover:text-primary-main cursor-pointer">Help Center</li>
            <li className="hover:text-primary-main cursor-pointer">Contact Us</li>
            <li className="hover:text-primary-main cursor-pointer">Report Abuse</li>
            <li className="hover:text-primary-main cursor-pointer">Submit a Dispute</li>
            <li className="hover:text-primary-main cursor-pointer">Policies & Rules</li>
          </ul>
        </div>

        {/* Trade Services */}
        <div>
          <h3 className="text-white font-bold mb-6">Trade Services</h3>
          <ul className="space-y-4 text-sm">
            <li className="hover:text-primary-main cursor-pointer">Trade Assurance</li>
            <li className="hover:text-primary-main cursor-pointer">Logistics Service</li>
            <li className="hover:text-primary-main cursor-pointer">Production Monitoring</li>
            <li className="hover:text-primary-main cursor-pointer">Letter of Credit</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-bold mb-6">{t('contact_us')}</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-primary-main shrink-0" />
              <span>{t('location')}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-primary-main shrink-0" />
              <span>+257 68 519 434</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-primary-main shrink-0" />
              <div className="flex flex-col">
                <span>murikimpanoinnovationhub@gmail.com</span>
                <span className="text-xs text-gray-500">Admin: gilbertgnbndayi@gmail.com</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-zinc-800 text-center text-xs text-gray-500">
        <p>© 2026 Murikimpano Innovation Hub. All rights reserved.</p>
      </div>
    </footer>
  );
};
