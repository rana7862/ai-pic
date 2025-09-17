import React, { useState, useRef, useCallback } from 'react';
import type { UploadedImage } from '../types';
import { IconUpload } from './Icon';

interface ImageUploaderProps {
  onImageUpload: (image: UploadedImage) => void;
}

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(',')[1]); // remove data:mime/type;base64, prefix
    };
    reader.onerror = (error) => reject(error);
  });
};

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file (PNG, JPG, etc.).');
        setPreview(null);
        return;
      }
      setError(null);
      setPreview(URL.createObjectURL(file));
      try {
        const base64 = await fileToBase64(file);
        onImageUpload({ base64, mimeType: file.type });
      } catch (err) {
        setError('Failed to read the image file.');
        console.error(err);
      }
    }
  }, [onImageUpload]);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
      />
      <div
        className="relative border-2 border-dashed border-border-color rounded-lg p-4 text-center cursor-pointer hover:border-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 bg-brand-bg group"
        onClick={handleClick}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        {preview ? (
          <img src={preview} alt="Image preview" className="relative z-10 max-h-64 w-auto mx-auto rounded-md shadow-md" />
        ) : (
          <div className="relative z-10 flex flex-col items-center justify-center h-48 text-text-secondary">
            <IconUpload className="w-12 h-12 mb-2 group-hover:text-primary transition-colors" />
            <p className="font-semibold text-text-main">Click to upload an image</p>
            <p className="text-sm">PNG, JPG, or WEBP</p>
          </div>
        )}
      </div>
      {error && <p className="text-red-400 mt-2 text-sm">{error}</p>}
    </div>
  );
};