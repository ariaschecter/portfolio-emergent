import React from 'react';
import { Github, Linkedin, ArrowUp } from 'lucide-react';
import { socialLinks, profileData } from '../mock/data';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              ARLX
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Full Stack Web Developer passionate about creating amazing digital experiences.
            </p>
            <div className="flex space-x-4">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-cyan-400 transition-colors"
              >
                <Github size={24} />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-cyan-400 transition-colors"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-600 dark:text-gray-400 hover:text-cyan-400 transition-colors">About</a></li>
              <li><a href="/portfolio" className="text-gray-600 dark:text-gray-400 hover:text-cyan-400 transition-colors">Portfolio</a></li>
              <li><a href="/blog" className="text-gray-600 dark:text-gray-400 hover:text-cyan-400 transition-colors">Blog</a></li>
              <li><a href="/contact" className="text-gray-600 dark:text-gray-400 hover:text-cyan-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Get in Touch</h4>
            <div className="space-y-2">
              <p className="text-gray-600 dark:text-gray-400">{profileData.email}</p>
              <p className="text-gray-600 dark:text-gray-400">{profileData.location}</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            © 2024 ARLX. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="mt-4 sm:mt-0 p-2 rounded-full bg-cyan-400 text-white hover:bg-cyan-500 transition-colors"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;