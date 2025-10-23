
import React, { useState, useEffect, useCallback } from 'react';
import { generateVideo } from './services/geminiService';
import type { AspectRatio } from './types';
import ApiKeySelector from './components/ApiKeySelector';
import VideoGenerator from './components/VideoGenerator';

const App: React.FC = () => {
  const [apiKeySelected, setApiKeySelected] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const checkApiKey = useCallback(async () => {
    setIsLoading(true);
    if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      setApiKeySelected(hasKey);
    } else {
      // aistudio might not be available immediately
      setApiKeySelected(false);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    checkApiKey();
  }, [checkApiKey]);
  
  const handleKeySelected = () => {
    setApiKeySelected(true);
  };

  const handleGenerate = async (prompt: string, aspectRatio: AspectRatio) => {
    setIsLoading(true);
    setGeneratedVideoUrl(null);
    setError(null);
    try {
      const videoUrl = await generateVideo(prompt, aspectRatio, setLoadingMessage);
      setGeneratedVideoUrl(videoUrl);
    } catch (e: any) {
      console.error(e);
      let errorMessage = e.message || 'An unknown error occurred.';
      if (errorMessage.includes('Requested entity was not found')) {
        errorMessage = 'API key not found or invalid. Please select a valid API key.';
        setApiKeySelected(false);
      }
      setError(errorMessage);
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };
  
  const renderContent = () => {
    if (isLoading && !loadingMessage) {
        return (
            <div className="flex justify-center items-center h-full">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (!apiKeySelected) {
      return <ApiKeySelector onKeySelected={handleKeySelected} />;
    }

    return (
      <VideoGenerator
        isLoading={isLoading}
        loadingMessage={loadingMessage}
        generatedVideoUrl={generatedVideoUrl}
        error={error}
        onGenerate={handleGenerate}
      />
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-600">
            Veo Video Generator
          </h1>
          <p className="text-gray-400 mt-2">Bring your ideas to life with AI-powered video creation.</p>
        </header>
        <main className="bg-gray-800/50 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-2xl border border-gray-700">
           {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
