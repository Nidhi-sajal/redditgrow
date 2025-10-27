import React from 'react';
import { motion } from 'framer-motion';
import { XCircle } from 'lucide-react';

const ProblemSection: React.FC = () => {
  const painPoints = [
    "Spending hours manually commenting on posts",
    "Missing optimal posting times across subreddits",
    "Getting shadowbanned for poor engagement strategies",
    "No way to track what actually drives growth"
  ];

  return (
    <motion.section
      className="py-20 bg-secondary text-text-primary"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-8">Reddit Growth Shouldn't Be This Hard</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              className="flex items-start p-6 bg-primary rounded-lg"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <XCircle className="text-error mr-4 mt-1" size={24} />
              <p className="text-left">{point}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default ProblemSection;
