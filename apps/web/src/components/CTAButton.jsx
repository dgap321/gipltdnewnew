
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const CTAButton = ({ to, children, variant = 'primary', showArrow = false, className = '', ...props }) => {
  const baseClasses = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] h-10 px-6 py-2";
  
  let variantClasses = "";
  if (variant === 'primary' || variant === 'default') {
    variantClasses = "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] shadow-sm hover:bg-[hsl(var(--primary-hover))] active:bg-[hsl(var(--primary-light))] border border-transparent";
  } else if (variant === 'secondary' || variant === 'outline') {
    variantClasses = "border-2 border-[hsl(var(--primary))] text-[hsl(var(--primary))] bg-transparent hover:bg-[hsl(var(--primary-hover))] hover:text-[hsl(var(--primary-foreground))] active:bg-[hsl(var(--primary-light))] shadow-sm";
  }

  const combinedClasses = cn(baseClasses, variantClasses, className);

  const buttonContent = (
    <>
      {children}
      {showArrow && <ArrowRight className="ml-1 h-4 w-4" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combinedClasses} style={{ textDecoration: 'none' }}>
        {buttonContent}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {buttonContent}
    </button>
  );
};

export default CTAButton;
