import React from 'react';
import { motion } from 'framer-motion';
import { Link, Settings, TrendingUp } from 'lucide-react';

const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      icon: <Link size={40} className="text-accent-blue" />,
      title: "Connect Your Reddit Account",
      description: "Secure OAuth integration with your Reddit account"
    },
    {
      icon: <Settings size={40} className="text-accent-blue" />,
      title: "Set Your Targets",
      description: "Choose subreddits, keywords, and engagement style"
    },
    {
      icon: <TrendingUp size={40} className="text-accent-blue" />,
      title: "Watch It Grow",
      description: "Monitor real-time analytics and adjust strategy"
    }
  ];

  return (
    <motion.section
      className="py-20 bg-secondary text-text-primary"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="flex items-center justify-center h-24 w-24 mx-auto mb-6 bg-primary rounded-full">
                {step.icon}
              </div>
              <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
              <p className="text-text-secondary">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default HowItWorksSection;
