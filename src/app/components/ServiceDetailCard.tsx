// src/components/ServiceDetailCard.tsx
import Link from 'next/link'; // อัญเชิญ Link
import React from 'react';

interface ServiceDetailCardProps {
  icon: React.ReactNode;
  title: string;
  href: string; // เพิ่ม href เข้ามา
}

export const ServiceDetailCard = ({ icon, title, href }: ServiceDetailCardProps) => {
  return (
    <Link href={href} className="block group">
      <div className="bg-white p-4 rounded-xl shadow-sm border border-border-soft transition-all duration-300 group-hover:shadow-lg group-hover:border-primary-teal group-hover:-translate-y-1">
        <div className="flex items-center gap-4">
          <div className="bg-teal-50 text-primary-teal p-3 rounded-lg transition-colors duration-300 group-hover:bg-teal-100">
            {icon}
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-dark-text">{title}</h3>
            {/* UX Improvement: เปลี่ยนจากแถบสีทึบ เป็นแถบที่ดูเหมือน Skeleton loading */}
            <div className="mt-2 w-1/3 h-3 bg-gray-200 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </Link>
  );
};