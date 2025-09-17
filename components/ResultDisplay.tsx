
import React, { useEffect } from 'react';
import type { GeneratedContent } from '../types';
import { IconDownload, IconFlask, IconWand } from './Icon';

interface ResultDisplayProps {
  content: GeneratedContent | null;
  onEnhance: () => void;
  isEnhancing: boolean;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ content, onEnhance, isEnhancing }) => {
  useEffect(() => {
    const videoUrl = content?.video;
    // This cleanup function will be called when the component unmounts
    // or when the content.video prop changes, preventing memory leaks.
    return () => {
      if (videoUrl && videoUrl.startsWith('blob:')) {
        URL.revokeObjectURL(videoUrl);
      }
    };
  }, [content?.video]);

  if (!content || (!content.image && !content.video && !content.text)) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center text-center text-text-secondary p-4">
        <IconFlask className="w-24 h-24 mb-4 text-primary opacity-50" />
        <h3 className="text-xl font-display tracking-wider text-text-main">Your creation will appear here</h3>
        <p className="max-w-md mt-2">Upload a photo, write your spell, and witness the magic of creation!</p>
      </div>
    );
  }

  const handleDownload = () => {
    const url = content?.image || content?.video;
    if (!url) return;

    const link = document.createElement('a');
    link.href = url;
    
    const isVideo = !!content?.video;
    link.download = isVideo ? 'ai-alchemist-video.mp4' : 'ai-alchemist-image.png';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const ResultContainer: React.FC<{children: React.ReactNode}> = ({ children }) => (
    <div className="p-1 rounded-lg bg-gradient-to-br from-primary to-accent animate-glow shadow-2xl shadow-primary/20">
      {children}
    </div>
  );

  return (
    <div className="flex flex-col items-center gap-6">
       {content.video && (
         <ResultContainer>
            <div className="relative group w-full rounded-md overflow-hidden">
                <video src={content.video} controls autoPlay loop muted className="w-full object-contain bg-black max-h-[60vh]" />
                <button
                    onClick={handleDownload}
                    title="Download Video"
                    className="absolute top-4 right-4 bg-black/60 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-primary backdrop-blur-sm"
                >
                    <IconDownload className="w-6 h-6" />
                </button>
            </div>
         </ResultContainer>
      )}
      {content.image && (
        <ResultContainer>
          <div className="relative group w-full rounded-md overflow-hidden">
            <img src={content.image} alt="Generated result" className="w-full object-contain max-h-[60vh]" />
            <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={onEnhance}
                disabled={isEnhancing}
                title="Enhance Image"
                className="bg-black/60 text-white p-3 rounded-full hover:bg-primary disabled:bg-gray-600 backdrop-blur-sm"
              >
                {isEnhancing ? <div className="w-6 h-6 border-2 border-t-white border-transparent rounded-full animate-spin"></div> : <IconWand className="w-6 h-6" />}
              </button>
              <button
                onClick={handleDownload}
                title="Download Image"
                className="bg-black/60 text-white p-3 rounded-full hover:bg-primary backdrop-blur-sm"
              >
                <IconDownload className="w-6 h-6" />
              </button>
            </div>
          </div>
        </ResultContainer>
      )}
      {content.text && (
        <div className="w-full bg-brand-bg p-4 rounded-lg border border-border-color">
          <p className="text-text-secondary whitespace-pre-wrap">{content.text}</p>
        </div>
      )}
    </div>
  );
};
