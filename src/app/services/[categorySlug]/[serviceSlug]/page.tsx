// src/app/services/[categorySlug]/[serviceSlug]/page.tsx
'use client';

import { useState, use } from 'react';
import { Header } from '@/app/components/Header';
import { BottomNav } from '@/app/components/BottomNav';
import { SubHeader } from '@/app/components/SubHeader';
import { TabSwitcher } from '@/app/components/TabSwitcher';
import Link from 'next/link'; // อัญเชิญ Link
import { Download, FilePenLine  } from 'lucide-react';
import Image from 'next/image';

const formatTitle = (slug: string) => {
  return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

export default function ServiceFinalDetailPage({ params }: { params: Promise<{ categorySlug: string, serviceSlug: string }>  }) {
 const resolvedParams = use(params);
  const pageTitle = formatTitle(resolvedParams.serviceSlug);
  const { categorySlug, serviceSlug } = resolvedParams;
  const tabs = ['Document forms', 'Request for specification'];
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <div className="bg-light-gray min-h-screen">
      <Header />
      <SubHeader title={pageTitle} />
      
      <div className="bg-white sticky top-[128px] z-10"> {/* 128px = Header+SubHeader height */}
        <TabSwitcher tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      <main className="p-4 max-w-md mx-auto pb-32">
        {activeTab === 'Document forms' && (
          <div className="space-y-6 animate-fade-in">
            {/* UX Improvement: Visual Hierarchy for Buttons */}
            <div className="flex items-center justify-end gap-4">
              <button className="flex items-center gap-2 text-primary-teal font-semibold hover:opacity-80 transition-opacity">
                <Download size={18} />
                Download form
              </button>
            <Link
                // ใช้ค่าที่แกะแล้วที่นี่ด้วย
                href={`/services/${categorySlug}/${serviceSlug}/register`}
                className="flex items-center gap-2 bg-primary-teal text-white font-bold py-2 px-5 rounded-lg shadow-md hover:opacity-90 transition-opacity"
              >
                <FilePenLine size={18} />
                Register
              </Link>
            </div>

            {/* UX Improvement: Contained & Enhanced Image Preview */}
            <div className="bg-white p-2 sm:p-4 rounded-lg shadow-md border border-border-soft overflow-hidden">
              <Image
                src="/forms/passport-form-placeholder.png"
                alt="Passport Application Form"
                width={800}
                height={1128}
                priority // โหลดภาพนี้ก่อน
                className="rounded-md"
              />
            </div>
          </div>
        )}
        {activeTab === 'Request for specification' && (
          <div className="text-center py-12 animate-fade-in">
            <p className="text-subtle-text">This feature is coming soon.</p>
          </div>
        )}
      </main>
      
      {/* BottomNav is removed because this is a deep-level page. User should go back. */}
      <BottomNav />
    </div>
  );
}