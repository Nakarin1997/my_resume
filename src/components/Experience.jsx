import React, { useState } from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Experience = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [ref, isVisible] = useScrollAnimation();

  const jobs = [
    {
      company: 'Google',
      title: 'Senior Software Engineer',
      range: '2022 - Present',
      duties: [
        'Write modern, performant, clean code for internal projects.',
        'Work with a variety of languages and tools such as JavaScript, TypeScript, React, and more.',
        'Collaborate with designers, project managers, and other engineers.',
      ],
    },
    {
      company: 'Facebook',
      title: 'Software Engineer',
      range: '2019 - 2022',
      duties: [
        'Developed and maintained code for client-facing websites.',
        'Interfaced with clients on a weekly basis, providing technological expertise.',
      ],
    },
     {
      company: 'Amazon',
      title: 'Junior Developer',
      range: '2017 - 2019',
      duties: [
        'Built and shipped highly interactive web applications.',
        'Engineered and architected data-intensive services.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 ref={ref} className={`section-title-line flex items-center text-3xl font-bold mb-12 ${isVisible ? 'is-visible' : ''}`}>
        <span className="text-primary-600 dark:text-primary-400 font-mono text-2xl mr-4">02.</span> 
        Where I've Worked
        <span className="flex-1 h-px bg-gray-200 dark:bg-[#30363d] ml-6"></span>
      </h2>
      
      <div className={`fade-up flex flex-col md:flex-row gap-4 md:gap-8 ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
        <div className="flex md:flex-col overflow-x-auto no-scrollbar border-b-2 md:border-b-0 md:border-l-2 border-gray-200 dark:border-[#30363d] min-w-fit">
          {jobs.map((job, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`whitespace-nowrap md:whitespace-normal block text-left px-6 py-3 md:py-4 border-b-2 md:border-b-0 md:-ml-[2px] md:border-l-2 font-mono text-sm transition-all duration-200 ${
                activeTab === index 
                  ? 'bg-primary-600/10 dark:bg-primary-400/10 border-primary-600 dark:border-primary-400 text-primary-600 dark:text-primary-400' 
                  : 'border-transparent text-gray-500 dark:text-[#8b949e] hover:bg-gray-100 dark:hover:bg-[#21262d] hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              {job.company}
            </button>
          ))}
        </div>
        
        <div className="flex-1 py-4 md:py-2">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-[#e6edf3] mb-2">
            {jobs[activeTab].title} <span className="text-primary-600 dark:text-primary-400">@ {jobs[activeTab].company}</span>
          </h3>
          <p className="font-mono text-sm mb-6 text-gray-500 dark:text-[#8b949e]">
            {jobs[activeTab].range}
          </p>
          <ul className="space-y-4">
            {jobs[activeTab].duties.map((duty, i) => (
              <li key={i} className="relative pl-6 text-gray-600 dark:text-[#8b949e] animate-[fadeInDuty_0.4s_ease_both]" style={{ animationDelay: `${i * 0.1}s` }}>
                <span className="absolute left-0 text-primary-600 dark:text-primary-400">▹</span>
                {duty}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <style>{`
        @keyframes fadeInDuty {
          from { opacity: 0; transform: translateX(10px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </section>
  );
};

export default Experience;
