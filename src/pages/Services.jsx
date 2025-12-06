import React from 'react';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data/services';
import { useTranslation } from 'react-i18next';

const Services = () => {
  const { t } = useTranslation();

  return (
    <div className="py-12 bg-transparent min-h-screen">
      <div className="container mx-auto px-6">
        <header className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-black mb-6">
            Our Services
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From expert hair styling to rejuvenating treatments, we offer a comprehensive range of beauty services tailored to you.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
