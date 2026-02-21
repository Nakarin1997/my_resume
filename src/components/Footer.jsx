import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 text-center text-sm font-mono text-gray-500 dark:text-[#8b949e]">
      <a href="#" className="inline-block mb-2 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
        Designed & Built by John Doe
      </a>
      <p>&copy; {new Date().getFullYear()}</p>
    </footer>
  );
};

export default Footer;
