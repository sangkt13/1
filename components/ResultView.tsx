import React from 'react';
import { Download, AlertCircle, RefreshCw } from 'lucide-react';
import { AppState } from '../types';

interface ResultViewProps {
  imageUri: string | null;
  state: AppState;
  error: string | null;
  onDownload: () => void;
  onReset: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ 
  imageUri, 
  state, 
  error,
  onDownload
}) => {
  if (state === AppState.ERROR) {
    return (
      <div className="w-full h-full min-h-[300px] border-2 border-dashed border-red-500/30 bg-red-500/5 rounded-xl flex flex-col items-center justify-center p-6 text-center">
        <AlertCircle className="w-10 h-10 text-red-400 mb-3" />
        <h3 className="text-lg font-medium text-red-200 mb-1">Generation Failed</h3>
        <p className="text-red-300/70 text-sm max-w-xs">{error}</p>
      </div>
    );
  }

  if (state === AppState.PROCESSING) {
    return (
      <div className="w-full h-full min-h-[300px] border-2 border-dashed border-indigo-500/30 bg-indigo-500/5 rounded-xl flex flex-col items-center justify-center p-6 text-center animate-pulse">
        <RefreshCw className="w-10 h-10 text-indigo-400 mb-4 animate-spin" />
        <h3 className="text-lg font-medium text-indigo-200 mb-1">Gemini is thinking...</h3>
        <p className="text-indigo-300/70 text-sm">Processing your request with Nano Banana.</p>
      </div>
    );
  }

  if (!imageUri) {
    return (
      <div className="w-full h-full min-h-[300px] border-2 border-dashed border-slate-700 bg-slate-800/30 rounded-xl flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 bg-slate-800 rounded-lg mb-4 flex items-center justify-center opacity-50">
          <div className="w-8 h-8 border-2 border-slate-600 rounded-sm"></div>
        </div>
        <p className="text-slate-500 text-sm">Edited image will appear here</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[300px] rounded-xl overflow-hidden group border border-slate-700 bg-black/20 flex items-center justify-center">
      <img 
        src={imageUri} 
        alt="Generated Result" 
        className="max-h-full max-w-full object-contain shadow-2xl"
      />
      
      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={onDownload}
          className="bg-white/90 text-slate-900 p-2 rounded-lg hover:bg-white shadow-lg transition-transform hover:scale-105 flex items-center gap-2 text-sm font-medium"
        >
          <Download className="w-4 h-4" />
          Download
        </button>
      </div>
    </div>
  );
};