import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: 'purple' | 'cyan' | 'none';
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', glow = 'none' }) => {
  const glowClass = glow === 'purple' ? 'glow-box-purple' : glow === 'cyan' ? 'glow-box-cyan' : '';
  
  return (
    <div className={`glass-panel rounded-2xl p-6 transition-all duration-300 ${glowClass} ${className}`}>
      {children}
    </div>
  );
};
