import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const toRotate = [ "I build things for the web.", "I create digital experiences.", "I love React." ];

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % toRotate.length;
      const fullText = toRotate[i];

      setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));

      setTypingSpeed(isDeleting ? 30 : 100);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(500);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-[radial-gradient(circle,rgba(88,166,255,0.05)_0%,rgba(13,17,23,0)_70%)] animate-[rotate_30s_linear_infinite] -z-10"></div>
      <style>{`
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-primary-600 dark:text-primary-400 mb-4 text-lg md:text-xl font-mono">Hi, my name is</p>
        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-500 dark:from-[#e6edf3] dark:to-[#8b949e]">
          John Doe
        </h1>
        <h2 className="text-3xl md:text-5xl text-gray-500 dark:text-gray-400 mb-8 min-h-[3rem] md:min-h-[4rem]">
          {text}<span className="inline-block ml-1 animate-[blink_1s_step-end_infinite]">|</span>
        </h2>
        <p className="max-w-2xl mx-auto mb-12 text-lg text-gray-600 dark:text-gray-400">
          I'm a software engineer specializing in building (and occasionally designing) exceptional digital experiences. Currently, I'm focused on building accessible, human-centered products.
        </p>
        <a href="#contact" className="inline-block px-8 py-4 bg-transparent border-2 border-primary-600 dark:border-primary-400 text-primary-600 dark:text-primary-400 rounded-md text-base font-bold transition-all duration-200 hover:bg-primary-600/10 dark:hover:bg-primary-400/10 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(9,105,218,0.2)] dark:hover:shadow-[0_5px_15px_rgba(88,166,255,0.2)]">
          Check out my work!
        </a>
      </div>
    </section>
  );
};

export default Hero;
