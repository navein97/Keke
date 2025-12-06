import React from 'react';
import { useTranslation } from 'react-i18next';
import { Instagram, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-brand-black pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-1 bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent blur-sm" />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <h2 className="text-3xl font-serif font-bold text-white mb-4">
              KEKE<span className="text-brand-gold">.</span>
            </h2>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Experience the pinnacle of beauty and luxury. Our expert stylists are dedicated to revealing your inner radiance.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-serif text-lg mb-6">{t('nav.contact')}</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0" />
                <span>Salmiya & Mahboula, Kuwait</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                <span>+965 6658 6965</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                <span>contact@kekebevarah.com</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-serif text-lg mb-6">Follow Us</h3>
            <div className="flex gap-4">
              <a href="https://instagram.com" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-gold hover:text-black transition-all group">
                <Instagram className="w-5 h-5" />
              </a>
              {/* Add more social icons as needed */}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Keke Bevarah. {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
