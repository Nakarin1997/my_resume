import React from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Skills = () => {
    const [ref, isVisible] = useScrollAnimation();
    const skills = [
        { category: "Frontend", icon: "🎨", items: ["React", "HTML", "CSS", "JavaScript", "TypeScript"] },
        { category: "Backend", icon: "⚙️", items: ["Node.js", "Express", "Python", "Django"] },
        { category: "Tools", icon: "🛠️", items: ["Git", "Docker", "AWS", "Figma"] }
    ];

    return (
        <section id="skills" className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
             <h2 ref={ref} className={`section-title-line flex items-center text-3xl font-bold mb-12 ${isVisible ? 'is-visible' : ''}`}>
                <span className="text-primary-600 dark:text-primary-400 font-mono text-2xl mr-4">03.</span> 
                My Skills
                <span className="flex-1 h-px bg-gray-200 dark:bg-[#30363d] ml-6"></span>
            </h2>
            <div className={`stagger-children grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${isVisible ? 'is-visible' : ''}`}>
                {skills.map((skillGroup, index) => (
                    <div key={index} className="bg-white dark:bg-[#161b22] p-8 rounded-xl shadow-sm border border-gray-100 dark:border-transparent transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_40px_-15px_rgba(2,12,27,0.7)] group">
                        <div className="text-4xl mb-4 transition-transform duration-300 group-hover:scale-110 origin-left">{skillGroup.icon}</div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-[#e6edf3] mb-6">{skillGroup.category}</h3>
                        <ul className="space-y-3">
                            {skillGroup.items.map((item, idx) => (
                                <li key={idx} className="flex items-center text-gray-600 dark:text-[#8b949e]">
                                    <span className="text-primary-600 dark:text-primary-400 mr-3 text-sm">▹</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
