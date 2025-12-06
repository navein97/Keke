import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import ServiceCard from '../components/ServiceCard';
import { products } from '../data/products';
import { services } from '../data/services';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const Home = () => {
  const { t } = useTranslation();
  const featuredProducts = products.slice(0, 3);
  const featuredServices = services.slice(0, 3);

  return (
    <div>
      <Hero />
      
      {/* Services Section */}
      <section className="py-24 bg-transparent relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-serif font-bold text-brand-black mb-4">
                {t('sections.services')}
              </h2>
              <p className="text-gray-600 max-w-lg">
                Discover our range of premium treatments designed to enhance your natural beauty.
              </p>
            </div>
            <Link to="/services" className="text-brand-gold hover:text-brand-black transition-colors mt-4 md:mt-0 font-medium">
              View All Services &rarr;
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-transparent relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-purple/20 to-transparent opacity-50" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-brand-black mb-4">
              {t('sections.featured')}
            </h2>
            <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link 
              to="/shop" 
              className="px-8 py-3 border border-brand-gold text-brand-gold font-semibold rounded-full hover:bg-brand-gold hover:text-brand-black transition-all inline-block"
            >
              Shop All Collection
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
