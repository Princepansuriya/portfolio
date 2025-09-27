'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="about" className="py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-pink-600 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-white mb-6">
              Cloud Architect in the Making
            </h3>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Hi, I&apos;m Prince Pansuriya — an M.Tech student in Cloud Computing (CGPA: 8.84) 
              and AWS Certified Solutions Architect – Associate, passionate about building 
              secure, scalable, and future-ready cloud-native solutions.
            </p>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              I specialize in Cloud Architecture, DevSecOps, and Automation, with hands-on 
              experience designing and deploying solutions using AWS, Kubernetes, Docker, 
              Terraform, and CI/CD pipelines. My goal is to leverage cloud and AI to solve 
              real-world challenges and architect intelligent, secure, and automated infrastructures.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-purple-400 font-semibold min-w-[120px]">Location:</span>
                <span className="text-gray-300">Chennai, Tamil Nadu, India</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-purple-400 font-semibold min-w-[120px]">Email:</span>
                <span className="text-gray-300">princepansuriyapatel@gmail.com</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-purple-400 font-semibold min-w-[120px]">Phone:</span>
                <span className="text-gray-300">+91 8799128299</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50"
          >
            <h4 className="text-xl font-semibold text-white mb-6">What I Bring to the Table</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-gray-300">AWS Certified Solutions Architect – Associate | GCP Certified</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-gray-300">Expertise in Docker, Kubernetes, Jenkins, and Linux for modern deployments</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-gray-300">Strong foundation in Cloud Security, Compliance, and DevSecOps practices</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-gray-300">Proven experience in automation & CI/CD for faster, reliable delivery</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-gray-300">Cloud Architecture: Designing scalable, resilient, and cost-optimized systems</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};