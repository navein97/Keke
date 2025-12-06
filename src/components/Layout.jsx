import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-transparent text-brand-black font-sans selection:bg-brand-gold selection:text-white">
      <Navbar />
      <main className="pt-24 min-h-[calc(100vh-300px)]">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
