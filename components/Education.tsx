'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Calendar, Award } from 'lucide-react';

export const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const education = [
    {
      degree: 'Master of Technology (M.Tech)',
      field: 'Cloud Computing',
      institution: 'SRM Institute of Science and Technology (SRM IST)',
      location: 'Chennai, Tamil Nadu, India',
      duration: 'August 2024 - May 2026',
      cgpa: '8.84',
      current: true,
      description: 'Specializing in advanced cloud computing technologies, distributed systems, and cloud architecture.'
    },
    {
      degree: 'Bachelor of Technology (B.Tech)',
      field: 'Computer Science & Engineering',
      institution: 'Gujarat Technological University (GTU)',
      location: 'Gujarat, India',
      duration: 'August 2020 - June 2024',
      cgpa: '8.94',
      current: false,
      description: 'Comprehensive study of computer science fundamentals, software engineering, and emerging technologies.'
    }
  ];

  return (
    <section id="education" className="py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Education</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-pink-600 mx-auto"></div>
        </motion.div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1 mb-6 lg:mb-0">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-600 rounded-lg flex items-center justify-center">
                      <GraduationCap size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{edu.degree}</h3>
                      <p className="text-purple-400 font-semibold">{edu.field}</p>
                    </div>
                  </div>

                  <h4 className="text-xl text-gray-300 font-semibold mb-2">{edu.institution}</h4>
                  <p className="text-gray-400 mb-4">{edu.description}</p>

                  <div className="flex flex-wrap gap-4 text-gray-300">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span className="text-sm">{edu.duration}</span>
                    </div>
                    {edu.current && (
                      <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                        Current
                      </span>
                    )}
                  </div>
                </div>

                <div className="lg:text-right">
                  <div className="bg-gradient-to-r from-purple-400 to-pink-600 rounded-xl p-6 text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Award size={20} className="text-white" />
                      <span className="text-white font-semibold">CGPA</span>
                    </div>
                    <div className="text-3xl font-bold text-white">{edu.cgpa}</div>
                    <div className="text-white/80 text-sm">out of 10.0</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Academic Journey Summary */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 text-center"
        >
          <h3 className="text-2xl font-semibold text-white mb-4">Academic Excellence</h3>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Maintaining consistently high academic performance with a combined CGPA demonstrating 
            strong theoretical foundation and practical application in computer science and cloud computing technologies.
          </p>
        </motion.div>
      </div>
    </section>
  );
};