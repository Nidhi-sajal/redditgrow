import React from 'react';
import { motion } from 'framer-motion';
import { Bot, BarChart, Zap, Shield } from 'lucide-react';

const SolutionSection: React.FC = () => {
  const features = [
    {
      icon: <Bot size={40} className="text-accent-blue" />,
      title: "AI-Powered Comments",
      description: "Contextually relevant comments that sound human and drive engagement"
    },
    {
      icon: <BarChart size={40} className="text-accent-blue" />,
      title: "Growth Analytics",
      description: "Track reach, engagement, and growth patterns over 7 and 30-day periods"
    },
    {
      icon: <Zap size={40} className="text-accent-blue" />,
      title: "Smart Automation",
      description: "Set it and forget it - your Reddit presence grows while you sleep"
    },
    {
      icon: <Shield size={40} className="text-accent-blue" />,
      title: "Safe Growth",
      description: "Anti-detection algorithms prevent shadowbans and account restrictions"
    }
  ];

  return (
    <motion.section
      className="py-20 bg-primary text-text-primary"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-12">Meet Your Reddit Growth Assistant</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="p-8 bg-secondary rounded-lg text-center"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
              <p className="text-text-secondary">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default SolutionSection;
