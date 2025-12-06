import React from 'react';
import { ShoppingBag } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="glass-card overflow-hidden group">
      <div className="relative h-80 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button className="px-6 py-2 bg-brand-gold text-brand-black font-semibold rounded-full translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            View Details
          </button>
        </div>
      </div>
      
      <div className="p-6">
        <div className="text-xs text-brand-gold uppercase tracking-wider font-semibold mb-2">
          {product.category}
        </div>
        <h3 className="text-lg font-serif font-bold text-brand-black mb-2 line-clamp-2 min-h-[3.5rem]">
          {product.name}
        </h3>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-medium text-brand-black">{product.price}</span>
          <button className="p-2 rounded-full border border-black/10 hover:bg-brand-gold hover:text-black hover:border-brand-gold transition-colors text-brand-black">
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
