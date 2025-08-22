import React from 'react';
import { Link } from 'react-router-dom';

/**
 * @param {{
 *  as?: 'button' | 'a' | 'Link';
 *  to?: string;
 *  href?: string;
 *  variant?: 'primary' | 'secondary';
 *  children: React.ReactNode;
 *  className?: string;
 *  onClick?: () => void;
 * }} props
 */
const Button = ({ as = 'button', to, href, variant = 'primary', children, className = '', ...props }) => {
  const baseClasses = 'inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 font-semibold text-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-primary-focus focus:ring-primary',
    secondary: 'bg-secondary text-white hover:bg-slate-700 focus:ring-secondary',
  };

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (as === 'Link') {
    return (
      <Link to={to || '#'} className={combinedClasses} {...props}>
        {children}
      </Link>
    );
  }

  if (as === 'a') {
    return (
      <a href={href || '#'} className={combinedClasses} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};

export default Button;