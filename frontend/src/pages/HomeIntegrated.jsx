import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Code, Database, Globe, Award, Calendar, User, MessageSquare } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Skeleton } from '../components/ui/skeleton';

// API imports
import { profileAPI, experienceAPI, educationAPI, skillsAPI } from '../services/api';
import { useApi } from '../hooks/useApi';

// Fallback data from mock
import { testimonials } from '../mock/data';

const Home = () => {
  const observerRef = useRef();

  // API calls with loading states
  const { data: profile, loading: profileLoading, error: profileError } = useApi(() => profileAPI.getProfile());
  const { data: experiences, loading: experiencesLoading } = useApi(() => experienceAPI.getExperiences());
  const { data: education, loading: educationLoading } = useApi(() => educationAPI.getEducation());
  const { data: skills, loading: skillsLoading } = useApi(() => skillsAPI.getSkills());

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const categoryIcons = {
    Frontend: <Globe className="w-6 h-6" />,
    Backend: <Code className="w-6 h-6" />,
    Database: <Database className="w-6 h-6" />,
    DevOps: <Globe className="w-6 h-6" />
  };

  // Loading skeleton component
  const LoadingSkeleton = ({ lines = 3 }) => (
    <div className="space-y-2">
      {Array(lines).fill(0).map((_, i) => (
        <Skeleton key={i} className="h-4 w-full" />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative z-10">
          <div className="animate-on-scroll">
            {profileLoading ? (
              <Skeleton className="w-32 h-32 rounded-full mx-auto mb-8" />
            ) : (
              <img
                src={profile?.profileImage || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"}
                alt={profile?.name || "Profile"}
                className="w-32 h-32 rounded-full mx-auto mb-8 border-4 border-cyan-400 shadow-xl hover:scale-105 transition-transform duration-300"
              />
            )}
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {profileLoading ? "Loading..." : profile?.name?.split(' ').pop() || "ARLX"}
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              {profileLoading ? (
                <LoadingSkeleton lines={2} />
              ) : (
                profile?.bio || "Full Stack Web Developer passionate about creating amazing digital experiences"
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white">
                <Link to="/portfolio" className="flex items-center gap-2">
                  View My Work
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="border-cyan-400 text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-900">
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-on-scroll text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">About Me</h2>
            {profileLoading ? (
              <div className="max-w-3xl mx-auto">
                <LoadingSkeleton lines={3} />
              </div>
            ) : (
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                {profile?.bio || "Loading about information..."}
              </p>
            )}
            {profileError && (
              <p className="text-red-500 mt-4">Error loading profile information</p>
            )}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-on-scroll text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 flex items-center justify-center gap-3">
              <Calendar className="w-8 h-8 text-cyan-400" />
              Experience
            </h2>
          </div>
          <div className="space-y-8">
            {experiencesLoading ? (
              Array(3).fill(0).map((_, i) => (
                <Card key={i} className="animate-on-scroll">
                  <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-4 w-1/3" />
                  </CardHeader>
                  <CardContent>
                    <LoadingSkeleton lines={3} />
                  </CardContent>
                </Card>
              ))
            ) : experiences ? (
              experiences.map((exp, index) => (
                <Card key={exp.id || index} className="animate-on-scroll hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <CardTitle className="text-xl text-gray-900 dark:text-white">{exp.position}</CardTitle>
                        <CardDescription className="text-lg font-semibold text-cyan-400">{exp.company}</CardDescription>
                      </div>
                      <Badge variant="outline" className="self-start md:self-center mt-2 md:mt-0">
                        {exp.duration}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies?.map((tech) => (
                        <Badge key={tech} variant="secondary" className="bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="text-center text-gray-600 dark:text-gray-400">No experience data available</p>
            )}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-on-scroll text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 flex items-center justify-center gap-3">
              <Award className="w-8 h-8 text-cyan-400" />
              Education
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {educationLoading ? (
              Array(2).fill(0).map((_, i) => (
                <Card key={i} className="animate-on-scroll">
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </CardHeader>
                  <CardContent>
                    <LoadingSkeleton lines={2} />
                  </CardContent>
                </Card>
              ))
            ) : education ? (
              education.map((edu) => (
                <Card key={edu.id} className="animate-on-scroll hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-xl text-gray-900 dark:text-white">{edu.degree}</CardTitle>
                    <CardDescription className="text-lg font-semibold text-cyan-400">{edu.institution}</CardDescription>
                    <Badge variant="outline" className="self-start">{edu.duration}</Badge>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-300">{edu.description}</p>
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="text-center text-gray-600 dark:text-gray-400 col-span-2">No education data available</p>
            )}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-on-scroll text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Skills & Technologies</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillsLoading ? (
              Array(4).fill(0).map((_, i) => (
                <Card key={i} className="animate-on-scroll">
                  <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {Array(3).fill(0).map((_, j) => (
                      <div key={j}>
                        <Skeleton className="h-4 w-full mb-2" />
                        <Skeleton className="h-2 w-full" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))
            ) : skills ? (
              Object.entries(skills).map(([category, categorySkills]) => (
                <Card key={category} className="animate-on-scroll hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-lg text-gray-900 dark:text-white">
                      <div className="text-cyan-400">{categoryIcons[category]}</div>
                      {category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {categorySkills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{skill.name}</span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="text-center text-gray-600 dark:text-gray-400 col-span-4">No skills data available</p>
            )}
          </div>
        </div>
      </section>

      {/* Testimonials Section - Using mock data for now */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-on-scroll text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 flex items-center justify-center gap-3">
              <MessageSquare className="w-8 h-8 text-cyan-400" />
              What People Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="animate-on-scroll hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <p className="text-gray-600 dark:text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback><User className="w-4 h-4" /></AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.position}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-400 to-blue-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-on-scroll">
            <h2 className="text-4xl font-bold text-white mb-4">Ready to work together?</h2>
            <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
              Let's create something amazing together. I'm always excited to take on new challenges.
            </p>
            <Button size="lg" variant="secondary" className="bg-white text-cyan-500 hover:bg-gray-100">
              <Link to="/contact">Get In Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;