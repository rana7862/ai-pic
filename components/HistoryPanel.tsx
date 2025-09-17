
import React from 'react';
import type { HistoryItem } from '../types';
import { IconPhoto, IconVideo, IconRestore } from './Icon';

interface HistoryPanelProps {
  history: HistoryItem[];
  onRestore: (item: HistoryItem) => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onRestore }) => {
  if (history.length === 0) {
    return (
      <div className="text-center text-text-secondary text-sm p-4 bg-brand-bg rounded-lg border border-dashed border-border-color">
        Your generation history will appear here.
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
      {history.map((item) => (
        <div
          key={item.id}
          className="group relative p-3 bg-brand-bg rounded-lg border border-border-color hover:border-primary transition-all duration-200 cursor-pointer flex gap-3 items-center"
          onClick={() => onRestore(item)}
          onKeyDown={(e) => e.key === 'Enter' && onRestore(item)}
          role="button"
          tabIndex={0}
          aria-label={`Restore session from ${new Date(item.id).toLocaleString()}`}
        >
          <img
            src={`data:${item.originalImage.mimeType};base64,${item.originalImage.base64}`}
            alt="Original"
            className="w-14 h-14 object-cover rounded-md flex-shrink-0 bg-black"
          />
          <div className="overflow-hidden flex-grow">
            <div className="flex items-center gap-2 text-primary">
              {item.mode === 'image' ? <IconPhoto className="w-4 h-4" /> : <IconVideo className="w-4 h-4" />}
              <p className="text-xs font-medium text-text-secondary">
                {new Date(item.id).toLocaleString()}
              </p>
            </div>
            <p className="text-sm text-text-main truncate" title={item.prompt}>
              {item.prompt}
            </p>
          </div>
           <div
              title="Restore Session"
              className="absolute top-1/2 right-3 -translate-y-1/2 bg-surface/80 text-primary p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-primary hover:text-white backdrop-blur-sm"
           >
              <IconRestore className="w-5 h-5" />
           </div>
        </div>
      ))}
    </div>
  );
};
