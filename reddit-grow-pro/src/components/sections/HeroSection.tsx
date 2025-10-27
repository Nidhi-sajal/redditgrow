import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <motion.section
      className="min-h-screen flex items-center justify-center text-center bg-primary text-text-primary"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-4xl mx-auto px-4">
        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-4"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Grow Your Reddit Presence on Autopilot
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-text-secondary mb-8"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Automated commenting system that builds authentic engagement while you focus on content creation
        </motion.p>
        <div className="flex justify-center gap-4">
          <motion.button
            className="bg-gradient-to-r from-accent-blue to-accent-purple text-white font-bold py-3 px-6 rounded-lg shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Free Trial
          </motion.button>
          <motion.button
            className="bg-secondary text-white font-bold py-3 px-6 rounded-lg shadow-lg flex items-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Watch Demo <ArrowRight className="ml-2" />
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
};

export default HeroSection;
