import React from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const About = () => {
  const [titleRef, titleVisible] = useScrollAnimation();
  const [contentRef, contentVisible] = useScrollAnimation();
  const [imgRef, imgVisible] = useScrollAnimation();

  return (
    <section id="about" className="py-24 bg-white dark:bg-[#161b22] transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <h2
            ref={titleRef}
            className={`section-title-line text-3xl font-bold mb-8 ${titleVisible ? 'is-visible' : ''}`}
          >
            About Me
          </h2>
          <div ref={contentRef} className={`slide-left space-y-4 text-gray-600 dark:text-[#8b949e] ${contentVisible ? 'is-visible' : ''}`}>
            <p>
              Hello! My name is John and I enjoy creating things that live on the internet. My interest in web development started back in 2012 when I decided to try editing custom Tumblr themes — turns out hacking together HTML & CSS was pretty fun!
            </p>
            <p>
              Fast-forward to today, and I've had the privilege of working at an advertising agency, a start-up, a huge corporation, and a student-led design studio. My main focus these days is building accessible, inclusive products and digital experiences at Upstatement for a variety of clients.
            </p>
            <p>Here are a few technologies I've been working with recently:</p>
            <ul className="grid grid-cols-2 gap-2 mt-4">
              {['JavaScript (ES6+)', 'React', 'Node.js', 'TypeScript', 'Eleventy', 'WordPress'].map((tech) => (
                <li key={tech} className="relative pl-6 text-sm font-mono text-gray-800 dark:text-[#e6edf3]">
                  <span className="absolute left-0 text-primary-600 dark:text-primary-400">▹</span>
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div ref={imgRef} className={`slide-right relative max-w-[350px] mx-auto w-full group ${imgVisible ? 'is-visible' : ''}`}>
          <div className="absolute top-5 left-5 w-full h-full border-2 border-primary-600 dark:border-primary-400 rounded-lg -z-10 transition-transform duration-300 group-hover:-translate-x-2 group-hover:-translate-y-2"></div>
          <div className="bg-gray-100 dark:bg-[#0d1117] rounded-lg overflow-hidden relative z-10 grayscale transition-all duration-300 group-hover:grayscale-0">
            <img src="/profile.png" alt="Profile" className="block w-full h-auto aspect-square object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
