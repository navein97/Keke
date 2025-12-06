import React from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useTranslation } from 'react-i18next';

const Shop = () => {
  const { t } = useTranslation();

  return (
    <div className="py-12 bg-transparent min-h-screen">
      <div className="container mx-auto px-6">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-black mb-6">
            {t('nav.shop')}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse our exclusive collection of premium hair bundles, wigs, lashes, and beauty essentials.
          </p>
        </header>

        {/* Filters/Categories (Placeholder) */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {['All', 'Bundles', 'Wigs', 'Lashes'].map((cat) => (
            <button 
              key={cat}
              className={`px-6 py-2 rounded-full border border-white/10 transition-colors ${
                cat === 'All' ? 'bg-brand-gold text-black border-brand-gold' : 'text-gray-600 hover:bg-black/5 border-black/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
