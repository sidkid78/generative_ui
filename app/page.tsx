'use client';
import React, { useState, useCallback } from 'react';
import { PromptInput } from './components/PromptInput';
import { HtmlRenderer } from './components/HtmlRenderer';
import { generateUiFromPrompt } from './services/geminiService';
import { Logo } from './components/Logo';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [generatedHtml, setGeneratedHtml] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedHtml('');

    try {
      const html = await generateUiFromPrompt(prompt);
      setGeneratedHtml(html);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt]);

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-white font-sans">
      <header className="flex-shrink-0 border-b border-slate-700 p-4">
        <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Logo />
              <h1 className="text-xl font-bold text-slate-200">Generative UI</h1>
            </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
        <div className="w-full md:w-1/3 flex-shrink-0 flex flex-col p-6 border-r border-slate-700 bg-slate-800/50 overflow-y-auto">
          <div className="flex-1 flex flex-col gap-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2 text-cyan-400">Describe the UI you want to create</h2>
              <p className="text-slate-400">
                Enter a detailed description, and Gemini will generate the HTML, CSS, and JavaScript for you.
                For example: &quot;A pricing page with three tiers: Basic, Pro, and Enterprise.&quot;
              </p>
            </div>
            <PromptInput
              prompt={prompt}
              setPrompt={setPrompt}
              onSubmit={handleGenerate}
              isLoading={isLoading}
            />
            {error && <div className="mt-4 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg">{error}</div>}
          </div>
          <footer className="text-center text-xs text-slate-500 mt-6">
            <p>Powered by Google Gemini</p>
          </footer>
        </div>
        <div className="flex-1 flex flex-col bg-slate-900">
          <HtmlRenderer htmlContent={generatedHtml} isLoading={isLoading} hasError={!!error} />
        </div>
      </main>
    </div>
  );
};

export default App;
