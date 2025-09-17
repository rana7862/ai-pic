import React, { useState } from 'react';
import { PROMPTS } from '../constants';
import { PromptCategory } from '../types';
import type { Prompt } from '../types';

interface PromptRepositoryProps {
  onSelectPrompt: (prompt: string) => void;
}

const categories = Object.values(PromptCategory);

export const PromptRepository: React.FC<PromptRepositoryProps> = ({ onSelectPrompt }) => {
  const [activeTab, setActiveTab] = useState<PromptCategory>(categories[0]);

  const filteredPrompts = PROMPTS.filter(p => p.category === activeTab);

  return (
    <div className="w-full">
      <div className="mb-4">
        <div className="flex space-x-2 p-1 bg-brand-bg rounded-lg border border-border-color">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`${
                activeTab === category
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'text-text-secondary hover:bg-surface/70 hover:text-text-main'
              } flex-1 whitespace-nowrap py-2 px-1 rounded-md font-medium text-xs md:text-sm transition-all duration-300`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
        {filteredPrompts.map((prompt: Prompt, index: number) => (
          <div
            key={index}
            onClick={() => onSelectPrompt(prompt.text)}
            className="p-3 bg-brand-bg rounded-lg cursor-pointer hover:bg-surface border border-transparent hover:border-primary transition-all duration-200 group"
          >
            <p className="text-sm text-text-secondary group-hover:text-text-main transition-colors">{prompt.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};