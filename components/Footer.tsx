'use client';

import { motion } from 'framer-motion';
import { Linkedin, Youtube, Mail, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900/80 backdrop-blur-sm border-t border-slate-700/50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Prince Pansuriya</h3>
            <p className="text-gray-400 mb-4">
              AWS Certified Solutions Architect passionate about building secure, 
              scalable, and future-ready cloud-native solutions.
            </p>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com/in/prince-pansuriya-167564221"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://youtube.com/@nextshifttech?si=1oJHwDOaQ_L2pnBQ"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
              >
                <Youtube size={24} />
              </a>
              <a
                href="mailto:princepansuriya966@gmail.com"
                className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="#about" className="block text-gray-400 hover:text-white transition-colors duration-200">
                About
              </a>
              <a href="#skills" className="block text-gray-400 hover:text-white transition-colors duration-200">
                Skills
              </a>
              <a href="#experience" className="block text-gray-400 hover:text-white transition-colors duration-200">
                Experience
              </a>
              <a href="#education" className="block text-gray-400 hover:text-white transition-colors duration-200">
                Education
              </a>
              <a href="#contact" className="block text-gray-400 hover:text-white transition-colors duration-200">
                Contact
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Info</h4>
            <div className="space-y-2 text-gray-400">
              <p>Chennai, Tamil Nadu, India</p>
              <p>princepansuriyapatel@gmail.com</p>
              <p>+91 8799128299</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700/50 mt-12 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-2">
            Made with <Heart size={16} className="text-red-500" /> by Prince Pansuriya © 2024
          </p>
        </div>
      </div>
    </footer>
  );
};