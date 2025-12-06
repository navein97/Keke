import React from 'react';
import * as Icons from 'lucide-react';

const ServiceCard = ({ service }) => {
  // Dynamically load icon
  const Icon = Icons[service.icon] || Icons.Sparkles;

  return (
    <div className="glass-card p-8 hover:-translate-y-2 transition-transform duration-300">
      <div className="w-14 h-14 rounded-2xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center mb-6 text-brand-purple">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="text-xl font-serif font-bold text-brand-black mb-3">
        {service.title}
      </h3>
      <p className="text-gray-600 leading-relaxed mb-6">
        {service.description}
      </p>
      <a href="https://wa.me/96566586965" className="text-brand-gold font-medium hover:text-brand-purple transition-colors flex items-center gap-2 group">
        Book Appointment <Icons.ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </a>
    </div>
  );
};

export default ServiceCard;
