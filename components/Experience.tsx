'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';

export const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const experiences = [
    {
      title: 'Content Creator',
      company: 'NextShif Tech',
      location: 'India',
      duration: 'September 2025 - Present',
      current: true,
      description: 'Creating Content on DevOps and Cloud',
      highlights: [
        'YouTube: https://youtube.com/@nextshifttech?si=1oJHwDOaQ_L2pnBQ',
        'Educating community on cloud technologies and DevOps practices'
      ]
    },
    {
      title: 'Cloud AI with AWS',
      company: 'Cloudcredits Technologies Pvt. Ltd.',
      location: 'Jaipur, Rajasthan, India',
      duration: 'August 2025 - September 2025',
      current: false,
      description: 'Worked on AI implementations using AWS cloud services',
      highlights: [
        'Implemented AI/ML solutions on AWS platform',
        'Worked with AWS AI services and cloud architecture'
      ]
    },
    {
      title: 'GCP Cloud Engineer',
      company: 'DC Info Tech Pvt Ltd',
      location: 'Mumbai, Maharashtra, India',
      duration: 'April 2025 - July 2025',
      current: false,
      description: 'Specialized in Google Cloud Platform engineering and implementation',
      highlights: [
        'Designed and implemented GCP cloud solutions',
        'Managed cloud infrastructure and deployments'
      ]
    },
    {
      title: 'AWS Solutions Architect',
      company: 'IIT Kanpur',
      location: 'India',
      duration: 'June 2024 - August 2024',
      current: false,
      description: 'Worked as Solutions Architect designing AWS-based solutions',
      highlights: [
        'Designed scalable and secure AWS architectures',
        'Collaborated with teams at prestigious IIT Kanpur'
      ]
    },
    {
      title: 'Python Developer',
      company: 'The Herons - Global Design Agency',
      location: 'Ahmedabad',
      duration: 'January 2024 - March 2024',
      current: false,
      description: 'Developed Python applications and automation solutions',
      highlights: [
        'Built Python applications for business automation',
        'Worked on backend development and API integrations'
      ]
    },
    {
      title: 'Cloud Computing Internship',
      company: 'TEACHNOOK (TEACHSCAPE ONLINE LEARNING SERVICES PRIVATE LIMITED)',
      location: 'Bengaluru, Karnataka, India',
      duration: 'August 2023 - November 2023',
      current: false,
      description: 'Cloud computing internship focusing on foundational cloud technologies',
      highlights: [
        'Learned cloud computing fundamentals',
        'Gained hands-on experience with cloud platforms'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-slate-800/20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-pink-600 mx-auto"></div>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div className="mb-4 md:mb-0">
                  <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                  <h4 className="text-xl text-purple-400 font-semibold mb-2">{exp.company}</h4>
                  {exp.current && (
                    <span className="inline-block bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                      Current
                    </span>
                  )}
                </div>
                <div className="text-gray-300 space-y-2">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span className="text-sm">{exp.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    <span className="text-sm">{exp.location}</span>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-300 text-lg mb-4">{exp.description}</p>
              
              <div className="space-y-2">
                {exp.highlights.map((highlight, highlightIndex) => (
                  <div key={highlightIndex} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-400">{highlight}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};