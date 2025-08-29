// src/components/forms/FileUpload.tsx
import { UploadCloud } from 'lucide-react';

interface FileUploadProps {
  label: string;
  id: string;
}

export const FileUpload = ({ label, id }: FileUploadProps) => {
  return (
    <div>
      <label className="block text-sm font-medium text-dark-text mb-1.5">{label}</label>
      <label 
        htmlFor={id} 
        className="flex flex-col items-center justify-center w-full h-28 border-2 border-border-soft border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-subtle-text">
          <UploadCloud className="w-8 h-8 mb-2" />
          <p className="text-sm">Upload image for document attachment</p>
        </div>
        <input id={id} type="file" className="hidden" />
      </label>
    </div>
  );
};