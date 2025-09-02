'use client';

import { useState, useEffect } from 'react';

interface AdBlockProps {
  size?: 'small' | 'medium' | 'large';
  position?: 'top' | 'bottom' | 'side';
  className?: string;
}

export default function AdBlock({ 
  size = 'medium', 
  position = 'side', 
  className = '' 
}: AdBlockProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  // Simulate ad loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 2000 + Math.random() * 1000); // Random delay between 2-3 seconds

    return () => clearTimeout(timer);
  }, []);

  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return 'h-24 w-full';
      case 'large':
        return 'h-64 w-full';
      case 'medium':
      default:
        return 'h-32 w-full';
    }
  };

  const getPositionClasses = () => {
    switch (position) {
      case 'top':
      case 'bottom':
        return 'mx-auto max-w-lg';
      case 'side':
      default:
        return 'w-full';
    }
  };

  if (!isLoaded) {
    // Skeleton loading state
    return (
      <div className={`${getSizeClasses()} ${getPositionClasses()} ${className}`}>
        <div className="bg-gray-100 border border-gray-200 rounded-lg p-3 h-full flex flex-col justify-center items-center animate-pulse">
          <div className="w-3/4 h-3 bg-gray-300 rounded mb-2"></div>
          <div className="w-1/2 h-3 bg-gray-300 rounded mb-2"></div>
          <div className="w-2/3 h-3 bg-gray-300 rounded"></div>
          <div className="text-xs text-gray-400 mt-2">Advertisement</div>
        </div>
      </div>
    );
  }

  // Mock ad content (placeholder for actual ads)
  return (
    <div className={`${getSizeClasses()} ${getPositionClasses()} ${className}`}>
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 border border-gray-200 rounded-lg p-3 h-full flex flex-col justify-center items-center hover:shadow-md transition-shadow duration-200">
        <div className="text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-lg mb-2 mx-auto flex items-center justify-center">
            <span className="text-white font-bold text-lg">🎮</span>
          </div>
          <h4 className="text-sm font-semibold text-gray-800 mb-1">Gaming Zone</h4>
          <p className="text-xs text-gray-600 leading-tight">
            Discover more exciting games and challenges!
          </p>
          <button className="mt-2 px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 transition-colors">
            Explore
          </button>
        </div>
        <div className="text-xs text-gray-400 mt-auto">Sponsored</div>
      </div>
    </div>
  );
}
