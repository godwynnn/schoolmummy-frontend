// components/Footer.js
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark-black text-white py-6 text-center">
      <div className="container mx-auto px-6">
        <p>&copy; {new Date().getFullYear()} ShoolMummy. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;