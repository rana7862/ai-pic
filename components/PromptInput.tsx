import React from 'react';
import { IconSparkles, IconPhoto, IconVideo } from './Icon';

type GenerationMode = 'image' | 'video';

interface PromptInputProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
  disabled: boolean;
  mode: GenerationMode;
  setMode: (mode: GenerationMode) => void;
}

export const PromptInput: React.FC<PromptInputProps> = ({ prompt, setPrompt, onGenerate, isLoading, disabled, mode, setMode }) => {
  const isButtonDisabled = isLoading || disabled || !prompt.trim();
  
  return (
    <div className="flex flex-col gap-4">
      <div className="flex w-full bg-brand-bg border border-border-color rounded-lg p-1">
        <button
          onClick={() => setMode('image')}
          disabled={isLoading}
          className={`w-1/2 flex items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-colors disabled:opacity-50 ${mode === 'image' ? 'bg-primary text-white shadow-md shadow-primary/30' : 'text-text-secondary hover:bg-surface'}`}
        >
          <IconPhoto className="w-5 h-5" />
          Edit Image
        </button>
        <button
          onClick={() => setMode('video')}
          disabled={isLoading}
          className={`w-1/2 flex items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-colors disabled:opacity-50 ${mode === 'video' ? 'bg-primary text-white shadow-md shadow-primary/30' : 'text-text-secondary hover:bg-surface'}`}
        >
          <IconVideo className="w-5 h-5" />
          Generate Video
        </button>
      </div>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder={mode === 'image' ? "e.g., Add a dragon flying in the background..." : "e.g., Animate the clouds moving slowly..."}
        className="w-full h-24 p-3 bg-brand-bg border border-border-color rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 text-text-main placeholder-text-secondary disabled:opacity-50"
        disabled={disabled}
      />
      <button
        onClick={onGenerate}
        disabled={isButtonDisabled}
        className={`w-full flex items-center justify-center gap-3 px-6 py-3 bg-gradient-to-r from-primary to-accent text-brand-bg font-bold rounded-lg shadow-lg hover:shadow-primary/40 transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:shadow-none transform hover:scale-105 disabled:scale-100 ${!isButtonDisabled && 'shadow-primary/30 animate-pulse-fast'}`}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          <>
            <IconSparkles className="w-5 h-5" />
            Generate
          </>
        )}
      </button>
    </div>
  );
};