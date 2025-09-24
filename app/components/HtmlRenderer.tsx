'use client';

import React from 'react';
import { LoadingSpinner } from './icons/LoadingSpinner';

interface HtmlRendererProps {
  htmlContent: string;
  isLoading: boolean;
  hasError: boolean;
}

export const HtmlRenderer: React.FC<HtmlRendererProps> = ({ htmlContent, isLoading, hasError }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 text-slate-400 p-8 text-center">
        <LoadingSpinner className="w-10 h-10" />
        <p className="text-lg font-medium">Generating your UI...</p>
        <p className="text-sm text-slate-500">This may take a few moments.</p>
      </div>
    );
  }

  if (hasError) {
      return (
        <div className="flex items-center justify-center h-full text-slate-400 p-8 text-center">
          <div className="bg-slate-800 p-8 rounded-lg border border-slate-700 max-w-md">
            <h3 className="text-xl font-semibold text-red-400 mb-2">Generation Failed</h3>
            <p className="text-slate-400">An error occurred while generating the UI. Please check the console for details and try modifying your prompt.</p>
          </div>
        </div>
    );
  }
  
  if (!htmlContent) {
    return (
        <div className="flex items-center justify-center h-full text-slate-400 p-8 text-center">
          <div className="bg-slate-800 p-8 rounded-lg border border-slate-700 max-w-md">
            <h3 className="text-xl font-semibold text-slate-300 mb-2">Your Generated UI Will Appear Here</h3>
            <p className="text-slate-400">Enter a prompt on the left and click &quot;Generate UI&quot; to see the magic happen.</p>
          </div>
        </div>
    );
  }

  return (
    <div className="w-full h-full p-4">
      <iframe
        srcDoc={htmlContent}
        title="Generated UI"
        className="w-full h-full bg-white border-2 border-slate-700 rounded-lg shadow-2xl shadow-slate-950/50"
        sandbox="allow-scripts allow-same-origin"
      />
    </div>
  );
};