import React from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

const Contact = () => {
  const { t } = useTranslation();

  return (
    <div className="py-12 bg-transparent min-h-screen relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-brand-purple/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-brand-gold/10 rounded-full blur-[120px]" />

      <div className="container mx-auto px-6 relative z-10">
        <header className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-black mb-6">
            Contact Us
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We'd love to hear from you. Book your appointment or ask us anything about our products and services.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info Card */}
          <div className="glass-card p-10 h-full flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-serif font-bold text-brand-black mb-8">Get in Touch</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple shrink-0 border border-brand-purple/20">
                    <MapPin />
                  </div>
                  <div>
                    <h3 className="text-brand-black font-medium mb-1">Visit Us</h3>
                    <p className="text-gray-600">Salmiya Branch & Mahboula Branch</p>
                    <p className="text-gray-500 text-sm mt-1">Kuwait</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple shrink-0 border border-brand-purple/20">
                    <Phone />
                  </div>
                  <div>
                    <h3 className="text-brand-black font-medium mb-1">Call Us</h3>
                    <p className="text-gray-600">+965 6658 6965</p>
                    <p className="text-gray-500 text-sm mt-1">Mon-Sat: 10am - 9pm</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple shrink-0 border border-brand-purple/20">
                    <Mail />
                  </div>
                  <div>
                    <h3 className="text-brand-black font-medium mb-1">Email Us</h3>
                    <p className="text-gray-600">contact@kekebevarah.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-brand-purple/5 rounded-xl border border-brand-purple/10">
              <p className="text-gray-700 text-sm italic">
                "Beauty is power, and a smile is its sword."
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="glass-card p-10">
            <h2 className="text-2xl font-serif font-bold text-brand-black mb-8">Send a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">First Name</label>
                  <input type="text" className="w-full bg-white/60 border border-black/10 rounded-lg px-4 py-3 text-brand-black focus:outline-none focus:border-brand-gold/50 focus:bg-white transition-colors" placeholder="Jane" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Last Name</label>
                  <input type="text" className="w-full bg-white/60 border border-black/10 rounded-lg px-4 py-3 text-brand-black focus:outline-none focus:border-brand-gold/50 focus:bg-white transition-colors" placeholder="Doe" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email Address</label>
                <input type="email" className="w-full bg-white/60 border border-black/10 rounded-lg px-4 py-3 text-brand-black focus:outline-none focus:border-brand-gold/50 focus:bg-white transition-colors" placeholder="jane@example.com" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Message</label>
                <textarea rows="4" className="w-full bg-white/60 border border-black/10 rounded-lg px-4 py-3 text-brand-black focus:outline-none focus:border-brand-gold/50 focus:bg-white transition-colors resize-none" placeholder="How can we help you?"></textarea>
              </div>

              <button type="button" className="w-full py-4 bg-brand-gold text-brand-black font-bold rounded-lg hover:bg-white transition-colors flex items-center justify-center gap-2">
                Send Message
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
