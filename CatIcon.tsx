
import React from 'react';

const CatIcon: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => (
    <span role="img" aria-label="cat" className={`text-4xl ${className}`}>🐱</span>
);

export default CatIcon;
