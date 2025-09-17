
export interface UploadedImage {
  base64: string;
  mimeType: string;
}

export interface GeneratedContent {
  image: string | null;
  video: string | null;
  text: string | null;
}

export interface HistoryItem {
  id: number;
  originalImage: UploadedImage;
  prompt: string;
  generatedContent: GeneratedContent;
  mode: 'image' | 'video';
}

export enum PromptCategory {
  VIRAL = 'Most Viral',
  USED = 'Most Used',
  FANTASY = 'Fantasy',
  CYBERPUNK = 'Cyberpunk',
  SURREAL = 'Surreal',
  FEMALE = 'Female Portraits',
  MALE = 'Male Portraits',
}

export interface Prompt {
  text: string;
  category: PromptCategory;
}