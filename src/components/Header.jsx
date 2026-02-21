import React, { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'My Cats', href: '#mycats' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-[1000] py-4 transition-all duration-400 ${
      scrolled 
        ? 'bg-white/85 dark:bg-[#0d1117]/80 backdrop-blur-md border-b border-gray-200 dark:border-[#30363d]' 
        : 'bg-transparent border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center whitespace-nowrap">
        <a href="#" className="min-w-fit text-xl md:text-2xl font-bold text-primary-600 dark:text-primary-400">
          DevResume
        </a>
        <div className="flex items-center gap-2 md:gap-4 overflow-x-auto no-scrollbar">
          <nav>
            <ul className="flex items-center space-x-1">
              {navLinks.map((link, i) => (
                <li key={link.name} className="opacity-0 animate-navFadeIn" style={{ animationDelay: `${i * 0.1}s` }}>
                  <a 
                    href={link.href} 
                    className="inline-block px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-md transition-all duration-200 hover:bg-gray-100 dark:hover:bg-[#21262d] hover:text-primary-600 dark:hover:text-primary-400 hover:-translate-y-0.5"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
