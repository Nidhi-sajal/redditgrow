import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const SocialProofSection: React.FC = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "SaaS Founder",
      quote: "Increased my Reddit karma by 300% in just 2 weeks",
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
    },
    {
      name: "Mike Rodriguez",
      role: "Content Creator",
      quote: "Finally cracked the Reddit algorithm with this tool",
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704e"
    }
  ];

  const metrics = [
    { value: "2.3M+", label: "Comments Generated" },
    { value: "95%", label: "Account Safety Rate" },
    { value: "4x", label: "Average Growth Increase" }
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
        <h2 className="text-4xl font-bold mb-12">Trusted by 500+ Reddit Marketers</h2>
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="p-8 bg-secondary rounded-lg text-left"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="flex items-center mb-4">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <p className="text-text-secondary">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-text-primary">"{testimonial.quote}"</p>
            </motion.div>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              className="p-8 bg-secondary rounded-lg"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.3 }}
            >
              <h3 className="text-4xl font-bold text-accent-blue mb-2">{metric.value}</h3>
              <p className="text-text-secondary">{metric.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default SocialProofSection;
