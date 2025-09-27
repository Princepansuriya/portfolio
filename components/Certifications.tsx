'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Shield, Cloud, Code, Trophy } from 'lucide-react';

export const Certifications = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const certifications = [
    {
      name: 'AWS Certified Solutions Architect – Associate',
      issuer: 'Amazon Web Services',
      icon: <Cloud size={24} />,
      color: 'from-orange-400 to-orange-600',
      description: 'Validates expertise in designing distributed systems on AWS platform'
    },
    {
      name: 'Google Cloud Platform Certified',
      issuer: 'Google Cloud',
      icon: <Cloud size={24} />,
      color: 'from-blue-400 to-blue-600',
      description: 'Demonstrates proficiency in Google Cloud technologies and services'
    },
    {
      name: 'AWS Academy Graduate - Cloud Architecting',
      issuer: 'AWS Academy',
      icon: <Shield size={24} />,
      color: 'from-green-400 to-green-600',
      description: 'Comprehensive training in cloud architecture principles and best practices'
    },
    {
      name: 'AWS for Beginners',
      issuer: 'Amazon Web Services',
      icon: <Award size={24} />,
      color: 'from-purple-400 to-purple-600',
      description: 'Foundational knowledge of AWS cloud services and solutions'
    },
    {
      name: 'Python Certification',
      issuer: 'Professional Development',
      icon: <Code size={24} />,
      color: 'from-yellow-400 to-yellow-600',
      description: 'Programming proficiency in Python for cloud and automation tasks'
    },
    {
      name: 'Smart India Hackathon',
      issuer: 'Government of India',
      icon: <Trophy size={24} />,
      color: 'from-pink-400 to-pink-600',
      description: 'National level hackathon participation demonstrating innovation skills'
    },
    {
      name: 'EdTech Hackathon',
      issuer: 'Educational Technology',
      icon: <Trophy size={24} />,
      color: 'from-indigo-400 to-indigo-600',
      description: 'Innovation in educational technology solutions'
    }
  ];

  return (
    <section id="certifications" className="py-20 px-4 bg-slate-800/20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Certifications & Achievements</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-pink-600 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Professional certifications and achievements demonstrating expertise in cloud technologies, 
            programming, and innovative problem-solving.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${cert.color} rounded-xl flex items-center justify-center text-white mb-4 mx-auto`}>
                {cert.icon}
              </div>
              
              <h3 className="text-lg font-bold text-white mb-2 text-center">{cert.name}</h3>
              <p className="text-purple-400 font-semibold text-center mb-3">{cert.issuer}</p>
              <p className="text-gray-400 text-sm text-center">{cert.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Languages Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50"
        >
          <h3 className="text-2xl font-semibold text-white mb-8 text-center">Languages</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4 mx-auto">
                ગુ
              </div>
              <h4 className="text-white font-semibold mb-2">Gujarati</h4>
              <p className="text-purple-400">Full Professional</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4 mx-auto">
                EN
              </div>
              <h4 className="text-white font-semibold mb-2">English</h4>
              <p className="text-purple-400">Professional Working</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4 mx-auto">
                हि
              </div>
              <h4 className="text-white font-semibold mb-2">Hindi</h4>
              <p className="text-purple-400">Full Professional</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};