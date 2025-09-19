import React from 'react';
import { Trophy, Calendar, Building2 } from 'lucide-react';
import { awards } from '../mock/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const Awards = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Trophy className="w-16 h-16 text-cyan-400 mr-4" />
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white">
              Awards & <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Recognition</span>
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Recognition and achievements throughout my professional journey
          </p>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {awards.map((award, index) => (
              <Card 
                key={award.id} 
                className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-l-4 border-l-cyan-400"
              >
                <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-2xl text-gray-900 dark:text-white flex items-center gap-3">
                        <Trophy className="w-6 h-6 text-cyan-400" />
                        {award.title}
                      </CardTitle>
                      <CardDescription className="text-lg font-semibold text-cyan-600 dark:text-cyan-400 mt-2 flex items-center gap-2">
                        <Building2 className="w-4 h-4" />
                        {award.organization}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2 mt-4 md:mt-0">
                      <Calendar className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                      <Badge variant="outline" className="text-lg px-3 py-1">
                        {award.year}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                    {award.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats Section */}
          <div className="mt-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl p-12 text-center">
            <h3 className="text-3xl font-bold text-white mb-8">Achievement Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">{awards.length}</div>
                <div className="text-cyan-100">Total Awards</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">5+</div>
                <div className="text-cyan-100">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">10+</div>
                <div className="text-cyan-100">Projects Completed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recognition Timeline */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-16">Recognition Timeline</h2>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full"></div>
            
            {awards.map((award, index) => (
              <div key={award.id} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-cyan-400 rounded-full border-4 border-white dark:border-gray-900 z-10"></div>
                
                {/* Content */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg text-gray-900 dark:text-white">{award.title}</CardTitle>
                      <CardDescription className="font-semibold text-cyan-600 dark:text-cyan-400">{award.organization}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">{award.description}</p>
                      <Badge variant="outline">{award.year}</Badge>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Awards;