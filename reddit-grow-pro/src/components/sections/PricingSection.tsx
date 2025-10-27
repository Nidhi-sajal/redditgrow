import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const PricingSection: React.FC = () => {
  const plans = [
    {
      name: "Starter",
      price: "$29/month",
      features: [
        "100 automated comments/month",
        "Basic analytics",
        "3 subreddit targets",
        "Email support"
      ],
      cta: "Start Free Trial"
    },
    {
      name: "Professional",
      price: "$79/month",
      popular: true,
      features: [
        "500 automated comments/month",
        "Advanced AI analytics",
        "Unlimited subreddit targets",
        "Priority support",
        "Custom comment styles"
      ],
      cta: "Start Free Trial"
    },
    {
      name: "Enterprise",
      price: "$199/month",
      features: [
        "Unlimited comments",
        "Multi-account management",
        "API access",
        "Dedicated support",
        "Custom integrations"
      ],
      cta: "Contact Sales"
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
        <h2 className="text-4xl font-bold mb-12">Choose Your Growth Plan</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`p-8 bg-primary rounded-lg border-2 ${plan.popular ? 'border-accent-blue' : 'border-secondary'}`}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
              <p className="text-4xl font-bold mb-6">{plan.price}</p>
              <ul className="text-left mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center mb-2">
                    <Check className="text-success mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 font-bold rounded-lg ${plan.popular ? 'bg-gradient-to-r from-accent-blue to-accent-purple' : 'bg-secondary'}`}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default PricingSection;
