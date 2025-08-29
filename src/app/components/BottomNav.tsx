// src/components/BottomNav.tsx
'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutGrid, BookMarked, MapPin, FileSearch } from 'lucide-react';

const navLinks = [
  { href: '/services', icon: LayoutGrid, label: 'Services' },
  { href: '/booking', icon: BookMarked, label: 'Queue Booking' },
  { href: '/service-point', icon: MapPin, label: 'Service Point' },
  { href: '/track-document', icon: FileSearch, label: 'Track Document' },
];

export const BottomNav = () => {
  const pathname = usePathname();

  return (
    <footer className="bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)] fixed bottom-0 left-0 right-0 z-20 pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex items-center justify-around py-3 max-w-md">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link 
              href={link.href} 
              key={link.label}
              className={`flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-primary-teal' : 'text-subtle-text'}`}
            >
              <link.icon size={24} />
              <span className="text-xs font-medium">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </footer>
  );
};