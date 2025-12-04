import React, { useEffect, useState } from 'react';
import { Award, Calendar, Building } from 'lucide-react';
import { awardsData } from '../mock';

const AwardsPage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-4">
            Awards & <span className="text-cyan-500">Certifications</span>
          </h1>
          <div className="w-24 h-1 bg-cyan-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Professional certifications and recognitions I've earned throughout my career
          </p>
        </div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {awardsData.map((award, index) => (
            <div
              key={award.id}
              className={`group bg-slate-50 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              } ${
                award.type === 'rectangle' ? 'sm:col-span-2' : ''
              }`}
              style={{
                transitionDelay: `${150 + index * 80}ms`
              }}
            >
              {/* Award Icon/Image */}
              <div className="mb-6 relative overflow-hidden rounded-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-cyan-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {award.icon ? (
                  <img
                    src={award.icon}
                    alt={award.title}
                    className={`w-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-105 ${
                      award.type === 'rectangle' ? 'h-40' : 'h-48'
                    }`}
                  />
                ) : (
                  <div
                    className={`flex items-center justify-center bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-lg ${
                      award.type === 'rectangle' ? 'h-40' : 'h-48'
                    }`}
                  >
                    <Award className="w-20 h-20 text-cyan-500" />
                  </div>
                )}
              </div>

              {/* Award Info */}
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-cyan-500 transition-colors duration-200">
                  {award.title}
                </h3>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Building className="w-4 h-4 text-cyan-500" />
                    <span className="font-semibold">{award.issuer}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Calendar className="w-4 h-4 text-cyan-500" />
                    <span>{award.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div
          className={`mt-16 text-center transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="bg-gradient-to-br from-cyan-50 to-slate-50 rounded-xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              Want to work together?
            </h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            <a
              href="/#contact"
              className="inline-block px-8 py-4 bg-cyan-500 text-white font-semibold rounded-lg hover:bg-cyan-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AwardsPage;
