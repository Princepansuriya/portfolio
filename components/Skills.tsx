'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Cloud, 
  Container, 
  Shield, 
  Code, 
  Database, 
  Server,
  Cpu,
  Globe
} from 'lucide-react';

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const skillCategories = [
    {
      title: 'Cloud Platforms',
      icon: <Cloud size={24} />,
      skills: ['AWS', 'Google Cloud Platform (GCP)', 'Azure Basics'],
      color: 'from-blue-400 to-blue-600'
    },
    {
      title: 'DevSecOps & Automation',
      icon: <Shield size={24} />,
      skills: ['Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'CI/CD'],
      color: 'from-green-400 to-green-600'
    },
    {
      title: 'Programming & Scripting',
      icon: <Code size={24} />,
      skills: ['Python', 'Bash/Shell', 'JavaScript', 'Linux Administration'],
      color: 'from-purple-400 to-purple-600'
    },
    {
      title: 'Cloud Architecture',
      icon: <Server size={24} />,
      skills: ['Microservices', 'Serverless', 'Load Balancing', 'Auto Scaling'],
      color: 'from-orange-400 to-orange-600'
    },
    {
      title: 'Security & Compliance',
      icon: <Shield size={24} />,
      skills: ['Cloud Security', 'Zero Trust', 'Compliance', 'IAM'],
      color: 'from-red-400 to-red-600'
    },
    {
      title: 'AI/ML & Data',
      icon: <Cpu size={24} />,
      skills: ['AWS AI Services', 'Machine Learning', 'Data Analytics', 'Big Data'],
      color: 'from-pink-400 to-pink-600'
    }
  ];

  const topSkills = [
    { name: 'AWS', level: 90 },
    { name: 'Kubernetes', level: 85 },
    { name: 'Docker', level: 88 },
    { name: 'Terraform', level: 82 },
    { name: 'Python', level: 85 },
    { name: 'DevSecOps', level: 80 },
    { name: 'GCP', level: 75 },
    { name: 'Jenkins', level: 80 }
  ];

  return (
    <section id="skills" className="py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-pink-600 mx-auto"></div>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105"
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center text-white mb-4`}>
                {category.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{category.title}</h3>
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="inline-block bg-slate-700/50 text-gray-300 px-3 py-1 rounded-full text-sm mr-2 mb-2"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skill Levels */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50"
        >
          <h3 className="text-2xl font-semibold text-white mb-8 text-center">Proficiency Levels</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topSkills.map((skill, index) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300 font-medium">{skill.name}</span>
                  <span className="text-purple-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-purple-400 to-pink-600 h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};