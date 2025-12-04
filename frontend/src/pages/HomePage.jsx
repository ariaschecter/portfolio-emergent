import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import FeaturedProjects from '../components/FeaturedProjects';
import LatestBlogs from '../components/LatestBlogs';
import Contact from '../components/Contact';

const HomePage = () => {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <FeaturedProjects />
      <LatestBlogs />
      <Contact />
    </>
  );
};

export default HomePage;
