
import React, { useState } from 'react';
import type { AspectRatio } from '../types';

interface VideoGeneratorProps {
  isLoading: boolean;
  loadingMessage: string;
  generatedVideoUrl: string | null;
  error: string | null;
  onGenerate: (prompt: string, aspectRatio: AspectRatio) => Promise<void>;
}

const LandscapeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm2-1a1 1 0 00-1 1v2h12V5a1 1 0 00-1-1H5zM4 9v6a1 1 0 001 1h10a1 1 0 001-1V9H4z" clipRule="evenodd" />
    </svg>
);

const PortraitIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5 3a2 2 0 012-2h6a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V3zm1-1a1 1 0 00-1 1v2h8V3a1 1 0 00-1-1H6zM5 7v10a1 1 0 001 1h8a1 1 0 001-1V7H5z" clipRule="evenodd" />
    </svg>
);


const VideoGenerator: React.FC<VideoGeneratorProps> = ({
  isLoading,
  loadingMessage,
  generatedVideoUrl,
  error,
  onGenerate,
}) => {
  const [prompt, setPrompt] = useState<string>('A majestic lion roaring on a cliff at sunrise, cinematic lighting.');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onGenerate(prompt, aspectRatio);
    }
  };
  
  if (isLoading) {
      return (
          <div className="flex flex-col items-center justify-center text-center p-8 min-h-[400px]">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-400 mb-6"></div>
              <h3 className="text-xl font-semibold text-white">Generating Your Masterpiece...</h3>
              <p className="text-gray-400 mt-2 max-w-sm">{loadingMessage}</p>
          </div>
      );
  }

  if (error) {
    return (
      <div className="text-center p-8 bg-red-900/20 border border-red-500 rounded-lg">
        <h3 className="text-xl font-bold text-red-400 mb-2">An Error Occurred</h3>
        <p className="text-red-300">{error}</p>
      </div>
    );
  }

  if (generatedVideoUrl) {
    return (
        <div className="flex flex-col items-center">
            <video
                src={generatedVideoUrl}
                controls
                autoPlay
                loop
                className={`w-full rounded-lg shadow-lg border-2 border-gray-700 ${aspectRatio === '16:9' ? 'aspect-video' : 'aspect-[9/16] max-w-sm mx-auto'}`}
            >
                Your browser does not support the video tag.
            </video>
            <button
                onClick={() => onGenerate(prompt, aspectRatio)}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-transform duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800"
                disabled={isLoading}
            >
                {isLoading ? 'Generating...' : 'Regenerate Video'}
            </button>
        </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">
          Enter your prompt
        </label>
        <textarea
          id="prompt"
          name="prompt"
          rows={4}
          className="block w-full bg-gray-900 border-gray-700 rounded-lg shadow-sm text-white focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 transition"
          placeholder="e.g., A futuristic city with flying cars at sunset"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
      </div>

      <div>
        <span className="block text-sm font-medium text-gray-300 mb-2">Aspect Ratio</span>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setAspectRatio('16:9')}
            className={`flex items-center justify-center p-3 rounded-lg text-sm font-semibold transition-all duration-200 ${aspectRatio === '16:9' ? 'bg-blue-600 text-white shadow-md ring-2 ring-blue-400' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
          >
            <LandscapeIcon />
            16:9 Landscape
          </button>
          <button
            type="button"
            onClick={() => setAspectRatio('9:16')}
            className={`flex items-center justify-center p-3 rounded-lg text-sm font-semibold transition-all duration-200 ${aspectRatio === '9:16' ? 'bg-blue-600 text-white shadow-md ring-2 ring-blue-400' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
          >
             <PortraitIcon />
            9:16 Portrait
          </button>
        </div>
      </div>

      <div>
        <button
          type="submit"
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500"
          disabled={isLoading || !prompt.trim()}
        >
          {isLoading ? 'Generating...' : 'Generate Video'}
        </button>
      </div>
    </form>
  );
};

export default VideoGenerator;
