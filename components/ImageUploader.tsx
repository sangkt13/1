import React, { useRef } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  currentImage: string | null;
  onImageSelected: (base64: string) => void;
  disabled?: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ 
  currentImage, 
  onImageSelected,
  disabled = false
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        onImageSelected(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    if (!disabled) {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/png, image/jpeg, image/webp"
        className="hidden"
      />
      
      <div 
        onClick={triggerUpload}
        className={`
          relative flex-1 min-h-[300px] w-full border-2 border-dashed rounded-xl flex flex-col items-center justify-center transition-all duration-200
          ${currentImage 
            ? 'border-slate-600 bg-slate-800/50' 
            : 'border-slate-600 hover:border-indigo-400 hover:bg-slate-800 cursor-pointer'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        {currentImage ? (
          <>
            <img 
              src={currentImage} 
              alt="Original" 
              className="max-h-full max-w-full object-contain rounded-lg shadow-lg"
            />
            {!disabled && (
              <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm p-2 rounded-lg text-xs text-white border border-white/10 cursor-pointer hover:bg-black/80">
                Click to change
              </div>
            )}
          </>
        ) : (
          <div className="text-center p-6">
            <div className="bg-slate-700/50 p-4 rounded-full inline-flex mb-4">
              <Upload className="w-8 h-8 text-indigo-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-200 mb-2">Upload Source Image</h3>
            <p className="text-slate-400 text-sm max-w-xs mx-auto">
              Click to browse. Supports JPG, PNG, WebP.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};