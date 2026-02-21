import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="relative overflow-hidden w-[42px] h-[42px] flex items-center justify-center text-xl rounded-full border border-gray-300 dark:border-[#30363d] text-gray-900 dark:text-[#e6edf3] bg-transparent transition-all duration-300 hover:border-primary-600 dark:hover:border-primary-400 hover:scale-110 hover:rotate-12"
    >
      <span 
        className="transition-transform duration-500 ease-in-out"
        style={{
          transform: theme === 'dark' ? 'rotate(0deg)' : 'rotate(360deg)',
        }}
      >
        {theme === 'dark' ? '☀️' : '🌙'}
      </span>
    </button>
  );
};

export default ThemeToggle;
