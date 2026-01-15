import React, { useState } from 'react';
import { Wand2, Loader2, SendHorizontal } from 'lucide-react';

interface PromptBarProps {
  onGenerate: (prompt: string) => void;
  isLoading: boolean;
  disabled: boolean;
}

export const PromptBar: React.FC<PromptBarProps> = ({ onGenerate, isLoading, disabled }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !disabled && !isLoading) {
      onGenerate(prompt);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <div className="relative flex items-center">
        <div className="absolute left-4 text-indigo-400">
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Wand2 className="w-5 h-5" />
          )}
        </div>
        
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={disabled || isLoading}
          placeholder={disabled ? "Upload an image to start editing..." : "Describe your edit (e.g., 'Add a neon sign', 'Turn the sky red')..."}
          className={`
            w-full pl-12 pr-14 py-4 bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all shadow-sm
            ${disabled ? 'cursor-not-allowed opacity-70' : ''}
          `}
        />
        
        <button
          type="submit"
          disabled={!prompt.trim() || disabled || isLoading}
          className={`
            absolute right-2 p-2 rounded-lg transition-colors
            ${(!prompt.trim() || disabled || isLoading)
              ? 'text-slate-600 cursor-not-allowed'
              : 'text-white bg-indigo-600 hover:bg-indigo-500 shadow-md'
            }
          `}
        >
          <SendHorizontal className="w-5 h-5" />
        </button>
      </div>
    </form>
  );
};