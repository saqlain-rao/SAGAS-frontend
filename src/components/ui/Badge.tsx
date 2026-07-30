import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'accent' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

const Badge: React.FC<BadgeProps> = ({ className, variant = 'default', size = 'md', children, text, ...props }) => {
  const variants = {
    default: 'bg-slate-100 text-slate-700',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-amber-100 text-amber-700',
    error: 'bg-red-100 text-red-700',
    info: 'bg-blue-100 text-blue-700',
    accent: 'bg-amber-500 text-white',
    outline: 'border-2 border-slate-300 text-slate-700 bg-transparent',
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center font-semibold rounded-full',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {text || children}
    </div>
  );
};

export { Badge };
export default Badge;