
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { PromptInput } from './components/PromptInput';
import { PromptRepository } from './components/PromptRepository';
import { ResultDisplay } from './components/ResultDisplay';
import { Loader } from './components/Loader';
import { HistoryPanel } from './components/HistoryPanel';
import { editImage, enhanceImage, generateVideo } from './services/geminiService';
import type { UploadedImage, GeneratedContent, HistoryItem } from './types';
import { IconHistory } from './components/Icon';

type GenerationMode = 'image' | 'video';

const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [mode, setMode] = useState<GenerationMode>('image');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isEnhancing, setIsEnhancing] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState({ title: '', message: ''});
  const [error, setError] = useState<string | null>(null);
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('ai-photo-alchemist-history');
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error("Failed to load history from localStorage", error);
      // If parsing fails, clear the corrupted data
      localStorage.removeItem('ai-photo-alchemist-history');
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('ai-photo-alchemist-history', JSON.stringify(history));
    } catch (error) {
      console.error("Failed to save history to localStorage", error);
    }
  }, [history]);

  const addToHistory = (result: GeneratedContent) => {
    if (!uploadedImage || !prompt) return;

    const newHistoryItem: HistoryItem = {
      id: Date.now(),
      originalImage: uploadedImage,
      prompt: prompt,
      generatedContent: result,
      mode: mode,
    };
    
    setHistory(prevHistory => [newHistoryItem, ...prevHistory].slice(0, 10));
  };

  const handleImageUpload = (image: UploadedImage) => {
    setUploadedImage(image);
    setGeneratedContent(null);
    setError(null);
  };

  const handleGenerate = useCallback(async () => {
    if (!uploadedImage || !prompt) {
      setError('Please upload an image and enter a prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);

    try {
      if (mode === 'image') {
        setLoadingMessage({ title: 'Conjuring an image...', message: 'The AI is working its magic. This can take a moment.' });
        const result = await editImage(uploadedImage.base64, uploadedImage.mimeType, prompt);
        setGeneratedContent(result);
        addToHistory(result);
      } else {
        setLoadingMessage({ title: 'Crafting your video...', message: 'This is a complex task for our AI and can take several minutes. Please be patient!' });
        const result = await generateVideo(uploadedImage.base64, uploadedImage.mimeType, prompt);
        setGeneratedContent(result);
        addToHistory(result);
      }
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate content. The model may be unavailable or the request was blocked. Details: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImage, prompt, mode]);

  const handleEnhance = useCallback(async () => {
    if (!generatedContent?.image) return;
    
    const base64Data = generatedContent.image.split(',')[1];
    if (!base64Data) return;

    setIsEnhancing(true);
    setError(null);
    setLoadingMessage({ title: 'Enhancing your image...', message: 'Applying high-resolution details and improving lighting.'});

    try {
      const result = await enhanceImage(base64Data, 'image/png');
      setGeneratedContent(prev => ({...prev, image: result.image, text: result.text || prev?.text }));
    } catch (err) {
      console.error(err);
      setError('Failed to enhance the image.');
    } finally {
      setIsEnhancing(false);
    }
  }, [generatedContent]);

  const handleRestoreHistory = (item: HistoryItem) => {
    setUploadedImage(item.originalImage);
    setPrompt(item.prompt);
    setGeneratedContent(item.generatedContent);
    setMode(item.mode);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const StepHeading: React.FC<{ number: number; title: string }> = ({ number, title }) => (
    <div className="flex items-center gap-4">
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold">{number}</div>
      <h2 className="text-xl font-display tracking-wider text-text-main">{title}</h2>
    </div>
  );

  return (
    <div className="min-h-screen bg-brand-bg font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Control Panel */}
          <div className="lg:col-span-5 flex flex-col gap-8 p-6 bg-surface rounded-xl shadow-lg border border-border-color">
            <div className="space-y-4">
              <StepHeading number={1} title="Upload Photo" />
              <ImageUploader onImageUpload={handleImageUpload} />
            </div>
            <hr className="border-border-color" />
            <div className="space-y-4">
              <StepHeading number={2} title="Create Your Spell" />
              <PromptInput
                prompt={prompt}
                setPrompt={setPrompt}
                onGenerate={handleGenerate}
                isLoading={isLoading}
                disabled={!uploadedImage}
                mode={mode}
                setMode={setMode}
              />
            </div>
             <hr className="border-border-color" />
            <div className="space-y-4">
               <h3 className="text-lg font-display tracking-wider text-text-secondary">Or use a pre-made one...</h3>
              <PromptRepository onSelectPrompt={setPrompt} />
            </div>
            <hr className="border-border-color" />
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                 <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary">
                    <IconHistory className="w-5 h-5" />
                 </div>
                 <h2 className="text-xl font-display tracking-wider text-text-main">History</h2>
              </div>
              <HistoryPanel history={history} onRestore={handleRestoreHistory} />
            </div>
          </div>

          {/* Result Display */}
          <div className="lg:col-span-7 flex flex-col p-6 bg-surface rounded-xl shadow-lg border border-border-color min-h-[70vh]">
            <h2 className="text-2xl font-display tracking-wider mb-4 text-text-main">The Cauldron</h2>
             {error && <div className="text-red-300 bg-red-900/30 p-4 rounded-lg border border-red-500/50">{error}</div>}
            {(isLoading || isEnhancing) ? <Loader title={loadingMessage.title} message={loadingMessage.message} /> : <ResultDisplay content={generatedContent} onEnhance={handleEnhance} isEnhancing={isEnhancing} />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;