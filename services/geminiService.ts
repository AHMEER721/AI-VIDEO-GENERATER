import { GoogleGenAI } from "@google/genai";
import type { AspectRatio } from '../types';

const LOADING_MESSAGES = [
    "Warming up the AI generators...",
    "Consulting with the digital muse...",
    "Translating your prompt into pixels...",
    "This can take a few minutes. Great art needs time!",
    "Assembling video frames, one by one...",
    "Rendering your vision into reality...",
    "Almost there, adding the final touches...",
];

export const generateVideo = async (
  prompt: string,
  aspectRatio: AspectRatio,
  setLoadingMessage: (message: string) => void
): Promise<string> => {
    if (!process.env.API_KEY) {
        throw new Error("API key is not available. Please select one.");
    }

    // Create a new instance right before the call to ensure the latest key is used.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    setLoadingMessage(LOADING_MESSAGES[0]);

    let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
            numberOfVideos: 1,
            resolution: '720p',
            aspectRatio: aspectRatio,
        }
    });

    let messageIndex = 1;
    const intervalId = setInterval(() => {
        setLoadingMessage(LOADING_MESSAGES[messageIndex % LOADING_MESSAGES.length]);
        messageIndex++;
    }, 8000);

    while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    clearInterval(intervalId);
    setLoadingMessage("Finalizing your video...");

    if (operation.error) {
        throw new Error(`Video generation failed: ${operation.error.message}`);
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;

    if (!downloadLink) {
        throw new Error("Video generation completed, but no download link was found.");
    }

    const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    if (!videoResponse.ok) {
        const errorText = await videoResponse.text();
        throw new Error(`Failed to download video: ${errorText}`);
    }
    
    const blob = await videoResponse.blob();
    return URL.createObjectURL(blob);
};
