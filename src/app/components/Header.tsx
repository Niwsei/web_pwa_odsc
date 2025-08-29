// src/components/Header.tsx
import { Building, Bell, ChevronDown } from 'lucide-react';
import Link from 'next/link'; 
import Image from 'next/image';

export const Header = () => {
  return (
    <header className="bg-primary-teal text-white shadow-md sticky top-0 z-20">
      <div className="mx-auto flex items-center justify-between p-4 max-w-md">
           <Link href="/services">
        <div className="flex items-center gap-3">
          <div className="bg-white/90 p-2 rounded-lg">
            <Building className="text-primary-teal" size={24} />
          </div>
          <span className="text-xl font-bold tracking-wider">ODSC</span>
        </div>
          </Link>
        <div className="flex items-center gap-4">
          <button aria-label="Notifications">
            <Bell size={24} />
          </button>
          <div className="flex items-center gap-1">
            {/* ในความเป็นจริง ควรใช้ Flag component ที่เหมาะสม */}
            <span className="text-lg">🇬🇧</span> 
            <ChevronDown size={16} />
          </div>
          <Image
            src="https://picsum.photos/200/300" // Placeholder avatar
            alt="User Avatar"
            width={40}
            height={40}
            className="rounded-full border-2 border-white/80"
            unoptimized
          />
        </div>
      </div>
    </header>
  );
};