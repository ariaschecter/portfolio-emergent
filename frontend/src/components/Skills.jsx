import React, { useEffect, useRef, useState } from 'react';
import { Code, Database, Server, Wrench } from 'lucide-react';
import { skillsData } from '../mock';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const getCategoryIcon = (category) => {
    if (category.includes('Backend')) return <Server className="w-6 h-6" />;
    if (category.includes('Frontend')) return <Code className="w-6 h-6" />;
    if (category.includes('Database')) return <Database className="w-6 h-6" />;
    if (category.includes('DevOps')) return <Wrench className="w-6 h-6" />;
    return <Code className="w-6 h-6" />;
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Tech <span className="text-cyan-500">Stack</span>
          </h2>
          <div className="w-24 h-1 bg-cyan-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Technologies and tools I use to build amazing web applications
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.map((category, index) => (
            <div
              key={category.id}
              className={`bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${150 + index * 150}ms`
              }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
                <div className="p-3 bg-cyan-50 rounded-lg text-cyan-500">
                  {getCategoryIcon(category.category)}
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  {category.category}
                </h3>
              </div>

              {/* Skills List */}
              <ul className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <li
                    key={skillIndex}
                    className="flex items-center gap-3 text-slate-700"
                  >
                    <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                    <span className="text-base font-medium">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
