
import { GoogleGenAI, Modality } from "@google/genai";
import type { GenerateContentResponse } from "@google/genai";
import type { GeneratedContent } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const processApiResponse = (response: GenerateContentResponse): GeneratedContent => {
  const result: GeneratedContent = { image: null, video: null, text: null };

  if (response.candidates && response.candidates.length > 0) {
    for (const part of response.candidates[0].content.parts) {
      if (part.text) {
        result.text = (result.text ? result.text + "\n" : "") + part.text;
      } else if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        result.image = `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
      }
    }
  }
  
  if (!result.image && !result.text) {
      throw new Error("API did not return a valid response. The prompt may have been rejected for safety reasons.");
  }

  return result;
}

export const editImage = async (base64ImageData: string, mimeType: string, prompt: string): Promise<GeneratedContent> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          { inlineData: { data: base64ImageData, mimeType: mimeType } },
          { text: prompt },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    return processApiResponse(response);

  } catch (error) {
    console.error('Error calling Gemini API for image edit:', error);
    if (error instanceof Error) {
        throw new Error(`Image editing failed: ${error.message}`);
    }
    throw new Error('An unknown error occurred while editing the image.');
  }
};

export const enhanceImage = async (base64ImageData: string, mimeType: string): Promise<GeneratedContent> => {
    try {
      const prompt = "Subtly enhance this image. Improve the lighting, sharpen details, and make the colors more vibrant without making it look unnatural.";
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: {
          parts: [
            { inlineData: { data: base64ImageData, mimeType: mimeType } },
            { text: prompt },
          ],
        },
        config: {
          responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
      });
  
      return processApiResponse(response);
  
    } catch (error) {
      console.error('Error calling Gemini API for image enhancement:', error);
      if (error instanceof Error) {
        throw new Error(`Image enhancement failed: ${error.message}`);
      }
      throw new Error('An unknown error occurred while enhancing the image.');
    }
  };


export const generateVideo = async (base64ImageData: string, mimeType: string, prompt: string): Promise<GeneratedContent> => {
    try {
        let operation = await ai.models.generateVideos({
            model: 'veo-2.0-generate-001',
            prompt: prompt,
            image: {
                imageBytes: base64ImageData,
                mimeType: mimeType,
            },
            config: {
                numberOfVideos: 1
            }
        });

        while (!operation.done) {
            await new Promise(resolve => setTimeout(resolve, 10000)); // Poll every 10 seconds
            operation = await ai.operations.getVideosOperation({ operation: operation });
        }

        const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;

        if (!downloadLink) {
            throw new Error("Video generation completed, but no download link was provided.");
        }
        
        // The URI requires the API key to be appended for access
        const videoApiUrl = `${downloadLink}&key=${process.env.API_KEY}`;
        
        // Fetch the video data and create a blob URL that the browser can play
        const videoResponse = await fetch(videoApiUrl);
        if (!videoResponse.ok) {
            throw new Error(`Failed to download video: ${videoResponse.statusText}`);
        }
        const videoBlob = await videoResponse.blob();
        const videoUrl = URL.createObjectURL(videoBlob);


        return {
            video: videoUrl,
            image: null,
            text: `Your video based on the prompt "${prompt}" is ready.`
        }

    } catch (error) {
        console.error('Error calling Gemini API for video generation:', error);
        if (error instanceof Error) {
            throw new Error(`Video generation failed: ${error.message}`);
        }
        throw new Error('An unknown error occurred while generating the video.');
    }
};
