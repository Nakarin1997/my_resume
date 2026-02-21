import React from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Contact = () => {
  const [ref, isVisible] = useScrollAnimation();
  return (
    <section id="contact" className="py-24 max-w-2xl mx-auto px-4 text-center">
      <div ref={ref} className={`scale-up ${isVisible ? 'is-visible' : ''}`}>
        <p className="text-primary-600 dark:text-primary-400 font-mono mb-4 text-sm md:text-base">
          05. What's Next?
        </p>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-[#e6edf3]">Get In Touch</h2>
        <p className="text-lg text-gray-600 dark:text-[#8b949e] mb-12">
          Although I'm not currently looking for any new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        <a href="mailto:hello@example.com" className="inline-block px-10 py-5 border-2 border-primary-600 dark:border-primary-400 text-primary-600 dark:text-primary-400 rounded-md font-bold text-lg transition-all duration-300 hover:bg-primary-600/10 dark:hover:bg-primary-400/10 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(9,105,218,0.2)] dark:hover:shadow-[0_5px_15px_rgba(88,166,255,0.2)]">
          Say Hello
        </a>
      </div>
    </section>
  );
};

export default Contact;
