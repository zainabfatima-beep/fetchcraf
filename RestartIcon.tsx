
import React from 'react';

const RestartIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M4.755 10.059a7.5 7.5 0 0112.548-3.364l1.903 1.903h-4.5a.75.75 0 00-.75.75v4.5l1.903-1.903a5.997 5.997 0 00-9.499 5.054c.148.973.57 1.874 1.155 2.652a.75.75 0 101.214-.884a4.498 4.498 0 01-1.12-1.99a4.5 4.5 0 014.23-5.917A4.5 4.5 0 0118 12.75v.75a.75.75 0 001.5 0v-.75a6 6 0 00-5.999-5.994A5.992 5.992 0 004.755 10.06z"
      clipRule="evenodd"
    />
  </svg>
);

export default RestartIcon;
