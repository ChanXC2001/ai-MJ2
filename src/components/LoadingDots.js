import React from 'react';

const LoadingDots = ({ theme = 'light' }) => {
  return (
    <div className="flex space-x-1">
      <div
        className={`w-2 h-2 rounded-full animate-bounce-dot ${
          theme === 'dark' ? 'bg-gray-500' : 'bg-gray-400'
        }`}
        style={{ animationDelay: '0ms' }}
      ></div>
      <div
        className={`w-2 h-2 rounded-full animate-bounce-dot ${
          theme === 'dark' ? 'bg-gray-500' : 'bg-gray-400'
        }`}
        style={{ animationDelay: '160ms' }}
      ></div>
      <div
        className={`w-2 h-2 rounded-full animate-bounce-dot ${
          theme === 'dark' ? 'bg-gray-500' : 'bg-gray-400'
        }`}
        style={{ animationDelay: '320ms' }}
      ></div>
    </div>
  );
};

export default LoadingDots;
