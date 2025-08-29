// src/components/SubHeader.tsx
'use client'; // ต้องเป็น Client Component เพื่อใช้ useRouter

import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';

export const SubHeader = ({ title }: { title: string }) => {
  const router = useRouter();

  return (
    <div className="bg-white sticky top-[72px] z-10 shadow-sm"> {/* 72px คือความสูงของ Header */}
      <div className="mx-auto flex items-center gap-4 p-4 max-w-md">
        <button 
          onClick={() => router.back()} 
          className="p-2 rounded-full hover:bg-light-gray transition-colors"
          aria-label="Go back"
        >
          <ChevronLeft className="text-dark-text" size={24} />
        </button>
        <h1 className="text-lg font-semibold text-dark-text">{title}</h1>
      </div>
    </div>
  );
};