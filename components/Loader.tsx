import React from 'react';

interface LoaderProps {
  title?: string;
  message?: string;
}

export const Loader: React.FC<LoaderProps> = ({ 
  title = "Conjuring an image...", 
  message = "The AI is working its magic. This can take a moment." 
}) => {
  return (
    <div className="flex-grow flex flex-col items-center justify-center text-center p-4">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 border-4 border-primary/30 rounded-full"></div>
        <div className="absolute inset-2 border-4 border-t-primary border-transparent rounded-full animate-spin"></div>
        <div className="absolute inset-4 border-2 border-accent/30 rounded-full"></div>
         <div className="absolute inset-6 border-2 border-t-accent border-transparent rounded-full animate-spin" style={{animationDirection: 'reverse', animationDuration: '1s'}}></div>
      </div>
      <h3 className="text-xl font-display tracking-wider mt-6 text-text-main">{title}</h3>
      <p className="text-text-secondary mt-2 max-w-sm">{message}</p>
    </div>
  );
};