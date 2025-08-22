import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {{
 *  icon?: React.ReactNode;
 *  title: string;
 *  description: string;
 *  className?: string;
 * }} props
 */
const Card = ({ icon, title, description, className = '' }) => {
  return (
    <motion.div
      className={`rounded-lg border border-stone-200 bg-surface p-8 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5 }}
    >
      {icon && (
        <div className="mb-4 inline-block rounded-full bg-amber-100 p-3 text-primary">
          {icon}
        </div>
      )}
      <h3 className="mb-2 text-xl font-bold text-text-primary">{title}</h3>
      <p className="text-text-secondary">{description}</p>
    </motion.div>
  );
};

export default Card;