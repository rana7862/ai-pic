import React from 'react';
import { IconPhotoEdit } from './Icon';

export const Header: React.FC = () => {
  return (
    <header className="bg-surface/50 backdrop-blur-lg border-b border-border-color/50 sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center gap-4">
        <IconPhotoEdit className="w-8 h-8 text-primary animate-glow" />
        <h1 className="text-3xl font-display tracking-widest text-text-main">
          AI Photo <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Alchemist</span>
        </h1>
      </div>
    </header>
  );
};