import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { PromptBar } from './components/PromptBar';
import { ResultView } from './components/ResultView';
import { editImageWithGemini } from './services/geminiService';
import { AppState } from './types';
import { Sparkles, Zap, Image as ImageIcon } from 'lucide-react';

export default function App() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleImageSelect = (base64: string) => {
    setOriginalImage(base64);
    setGeneratedImage(null);
    setAppState(AppState.IDLE);
    setErrorMsg(null);
  };

  const handleGenerate = async (prompt: string) => {
    if (!originalImage) return;

    setAppState(AppState.PROCESSING);
    setErrorMsg(null);
    setGeneratedImage(null); // Clear previous result while loading new one

    try {
      const result = await editImageWithGemini(originalImage, prompt);
      
      if (result.imageUri) {
        setGeneratedImage(result.imageUri);
        setAppState(AppState.SUCCESS);
      } else {
        throw new Error("No image data returned from the model.");
      }
    } catch (e: any) {
      setAppState(AppState.ERROR);
      setErrorMsg(e.message || "An unexpected error occurred.");
    }
  };

  const handleDownload = useCallback(() => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `gemini-edit-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }, [generatedImage]);

  const handleReset = () => {
    setGeneratedImage(null);
    setAppState(AppState.IDLE);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 selection:bg-indigo-500/30">
      
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-lg">
              <Zap className="w-5 h-5 text-white" fill="currentColor" />
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tight text-white">NanoEdit</h1>
              <p className="text-xs text-slate-400">Powered by Gemini 2.5 Flash Image</p>
            </div>
          </div>
          
          <div className="hidden sm:flex items-center gap-4 text-sm font-medium text-slate-400">
             <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Wait-less Editing
             </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {/* Intro Text */}
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Edit Images with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Natural Language</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Upload an image and tell Gemini how to change it. Add objects, apply filters, or change the scenery instantly.
          </p>
        </div>

        {/* Editor Area */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
          
          {/* Main Workspace Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-slate-800 min-h-[500px]">
            
            {/* Left: Input */}
            <div className="p-6 flex flex-col gap-4 bg-slate-900/50">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-slate-300 flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" /> Original Image
                </h3>
                {originalImage && (
                  <button 
                    onClick={() => setOriginalImage(null)} 
                    className="text-xs text-slate-500 hover:text-red-400 transition-colors"
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="flex-1 flex flex-col min-h-0">
                <ImageUploader 
                  currentImage={originalImage} 
                  onImageSelected={handleImageSelect}
                  disabled={appState === AppState.PROCESSING}
                />
              </div>
            </div>

            {/* Right: Output */}
            <div className="p-6 flex flex-col gap-4 bg-slate-900/50">
               <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-slate-300 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" /> AI Result
                </h3>
                {appState === AppState.SUCCESS && (
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full border border-green-500/30">
                    Completed
                  </span>
                )}
              </div>
              <div className="flex-1 flex flex-col min-h-0">
                <ResultView 
                  imageUri={generatedImage} 
                  state={appState} 
                  error={errorMsg}
                  onDownload={handleDownload}
                  onReset={handleReset}
                />
              </div>
            </div>

          </div>

          {/* Bottom Bar: Prompt Input */}
          <div className="border-t border-slate-800 bg-slate-800/30 p-6 backdrop-blur-sm">
             <div className="max-w-3xl mx-auto">
               <PromptBar 
                 onGenerate={handleGenerate} 
                 isLoading={appState === AppState.PROCESSING} 
                 disabled={!originalImage}
               />
               <div className="mt-3 flex justify-center gap-4 text-xs text-slate-500">
                  <span>Try: "Make it look like a sketch"</span>
                  <span className="hidden sm:inline">•</span>
                  <span>"Add a cat in the corner"</span>
                  <span className="hidden sm:inline">•</span>
                  <span>"Change background to a beach"</span>
               </div>
             </div>
          </div>

        </div>
      </main>
    </div>
  );
}