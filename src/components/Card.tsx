import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  icon: React.ReactNode;
  iconBgColor?: string;
  title: string;
  description: string;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ 
  icon, 
  iconBgColor = 'var(--primary)', 
  title, 
  description,
  className = ''
}) => {
  return (
    <motion.div 
      whileHover={{ y: -5, borderColor: 'var(--primary)' }}
      className={`glass card ${className}`}
      style={{
        padding: '2rem',
        borderRadius: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        minWidth: '280px',
        textAlign: 'left'
      }}
    >
      <div 
        style={{
          backgroundColor: iconBgColor,
          width: '50px',
          height: '50px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          marginBottom: '0.5rem'
        }}
      >
        {icon}
      </div>
      <div>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>{title}</h3>
        <p style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem', lineHeight: '1.5' }}>
          {description}
        </p>
      </div>
    </motion.div>
  );
};
