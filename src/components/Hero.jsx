import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const { t } = useTranslation();

  return (
    <div className="relative h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2000&auto=format&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-brand-black/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight animate-in slide-in-from-bottom-10 duration-700">
            {t('hero.title')}
          </h1>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed max-w-lg animate-in slide-in-from-bottom-12 duration-700 delay-100">
            {t('hero.subtitle')}
          </p>
          <div className="flex gap-4 animate-in slide-in-from-bottom-14 duration-700 delay-200">
            <Link 
              to="/services" 
              className="px-8 py-3 bg-brand-gold text-brand-black font-semibold rounded-full hover:bg-white transition-all flex items-center gap-2 group"
            >
              {t('hero.cta')}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/shop" 
              className="px-8 py-3 glass-white border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-all backdrop-blur-md"
            >
              {t('nav.shop')}
            </Link>
          </div>
        </div>
      </div>
      
      {/* Decorative Glows */}
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-brand-purple/50 rounded-full blur-[100px]" />
      <div className="absolute top-20 right-20 w-60 h-60 bg-brand-gold/20 rounded-full blur-[80px] animate-pulse" />
    </div>
  );
};

export default Hero;
