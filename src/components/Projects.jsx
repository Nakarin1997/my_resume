import React from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Projects = () => {
  const [ref, isVisible] = useScrollAnimation();

  const projects = [
    {
      title: 'Halcyon Theme',
      description: 'A minimal, dark blue theme for VS Code, Sublime Text, Atom, iTerm, and more. Available on Visual Studio Marketplace, Package Control, Atom Package Manager, and npm.',
      technologies: ['VS Code', 'Sublime Text', 'Atom', 'iTerm2', 'Hyper'],
      link: '#',
    },
    {
      title: 'Spotify Profile',
      description: 'A web app for visualizing personalized Spotify data. View your top artists, top tracks, recently played tracks, and detailed audio information of each track.',
      technologies: ['React', 'Styled Components', 'Spotify API', 'Express', 'Heroku'],
      link: '#',
    },
    {
      title: 'Build a Spotify Connected App',
      description: 'Having a hard time finding a comprehensive guide to the Spotify API? I made a video course that covers everything you need to know to build a web app with the Spotify API.',
      technologies: ['React', 'Express', 'Spotify API', 'Styled Components'],
      link: '#',
    },
  ];

  return (
    <section id="projects" className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
       <h2 ref={ref} className={`section-title-line flex items-center text-3xl font-bold mb-12 ${isVisible ? 'is-visible' : ''}`}>
          <span className="text-primary-600 dark:text-primary-400 font-mono text-2xl mr-4">04.</span> 
          Something I've Built
          <span className="flex-1 h-px bg-gray-200 dark:bg-[#30363d] ml-6"></span>
      </h2>
      <div className={`stagger-children grid gap-6 md:grid-cols-2 lg:grid-cols-3 ${isVisible ? 'is-visible' : ''}`}>
        {projects.map((project, index) => (
          <div key={index} className="bg-white dark:bg-[#161b22] border border-gray-100 dark:border-transparent p-8 rounded-xl transition-all duration-300 ease-in-out cursor-pointer relative z-10 hover:-translate-y-3 hover:shadow-[0_20px_30px_-15px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_30px_-15px_rgba(2,12,27,0.7)] hover:z-20 group flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <div className="text-primary-600 dark:text-primary-400 text-4xl">
                📂
              </div>
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-[#8b949e] hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                🔗
              </a>
            </div>
            <h3 className="text-xl font-bold mb-4 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              <a href={project.link} className="block text-gray-900 dark:text-[#e6edf3] group-hover:text-primary-600 dark:group-hover:text-primary-400">{project.title}</a>
            </h3>
            <p className="text-gray-600 dark:text-[#8b949e] text-sm mb-6 leading-relaxed flex-grow">
              {project.description}
            </p>
            <ul className="flex flex-wrap gap-x-3 gap-y-2 text-xs font-mono text-gray-500 dark:text-[#8b949e] mt-auto mt-4">
              {project.technologies.map((tech, i) => (
                <li key={i}>{tech}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
