import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram, FaArrowUp } from 'react-icons/fa';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="glass border-t border-white/10 pt-16 pb-8 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand & Description */}
          <div>
            <div className="text-3xl font-bold text-white tracking-wider flex items-center gap-1 mb-4">
              <span className="text-primary">&lt;</span>
              KR
              <span className="text-primary">/&gt;</span>
            </div>
            <p className="text-gray-400 max-w-sm">
              Developing modern web applications, solving real-world problems using Artificial Intelligence, and creating responsive user-friendly websites.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col md:items-center">
            <h3 className="text-xl font-semibold mb-6 text-white">Quick Links</h3>
            <div className="flex flex-col gap-3">
              {['Home', 'About', 'Projects', 'Contact'].map((link) => (
                <Link
                  key={link}
                  to={link.toLowerCase()}
                  smooth={true}
                  duration={500}
                  className="text-gray-400 hover:text-primary cursor-pointer transition-colors w-fit"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Social Media */}
          <div className="flex flex-col md:items-end">
            <h3 className="text-xl font-semibold mb-6 text-white">Connect</h3>
            <div className="flex gap-4">
              <a href="#" target="_blank" rel="noopener noreferrer" className="p-3 glass-card rounded-full text-gray-300 hover:text-white hover:bg-primary/20 hover:scale-110 transition-all duration-300">
                <FaGithub size={20} />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="p-3 glass-card rounded-full text-gray-300 hover:text-white hover:bg-primary/20 hover:scale-110 transition-all duration-300">
                <FaLinkedin size={20} />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="p-3 glass-card rounded-full text-gray-300 hover:text-white hover:bg-primary/20 hover:scale-110 transition-all duration-300">
                <FaInstagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Karthik Reddy. All rights reserved.
          </p>
          
          <Link to="home" smooth={true} duration={500}>
            <motion.button
              whileHover={{ y: -3 }}
              className="p-3 bg-primary rounded-full text-white shadow-lg shadow-primary/30 hover:bg-blue-600 transition-colors"
            >
              <FaArrowUp />
            </motion.button>
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
