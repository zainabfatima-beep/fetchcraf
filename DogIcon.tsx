
import React from 'react';

const DogIcon: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => (
    <span role="img" aria-label="dog" className={`text-4xl ${className}`}>🐶</span>
);

export default DogIcon;
