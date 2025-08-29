// เส้นทางไฟล์: src/app/services/[categorySlug]/page.tsx

import { Header } from '@/app/components/Header';
import { BottomNav } from '@/app/components/BottomNav';
import { SubHeader } from '@/app/components/SubHeader';
import { ServiceDetailCard } from '@/app/components/ServiceDetailCard';
import { Contact, CreditCard, Home, Landmark, Users, Receipt } from 'lucide-react'; // อัญเชิญไอคอนเผื่อหมวดหมู่อื่นๆ

// ฟังก์ชันแปลง slug กลับเป็น Title Case (เช่น 'immigration-services' -> 'Immigration Services')
const formatTitle = (slug: string) => {
  if (!slug) return '';
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

// ฟังก์ชันสร้าง slug จาก Title (เช่น 'Passport Application' -> 'passport-application')
const createSlug = (title: string) => {
  return title.toLowerCase().replace(/\s+/g, '-');
};

// ฐานข้อมูลจำลอง (Mock Database) - ในโลกแห่งความเป็นจริง ข้อมูลนี้จะมาจาก API
// เราใช้ `categorySlug` เป็น key เพื่อดึงข้อมูลที่ถูกต้อง
const MOCK_DATA = {
  'civil-registration-services': {
    title: 'Civil Registration Services',
    services: [
      { title: 'Birth Certificate', icon: <Contact size={24} /> },
      { title: 'Marriage Certificate', icon: <Users size={24} /> },
    ],
  },
  'business-registration-services': {
    title: 'Business Registration Services',
    services: [
      { title: 'New Company Registration', icon: <Landmark size={24} /> },
    ],
  },
  'immigration-services': {
    title: 'Immigration Services',
    services: [
      {
        title: 'Passport Application',
        icon: <Contact size={24} />,
      },
      {
        title: 'Visa Processing Support',
        icon: <CreditCard size={24} />,
      },
    ],
  },
  // เพิ่มข้อมูลสำหรับหมวดหมู่อื่นๆ ที่นี่
  'land-and-property-services': { title: 'Land And Property Services', services: [{ title: 'Property Transfer', icon: <Home size={24}/> }] },
  'tax-and-revenue-services': { title: 'Tax And Revenue Services', services: [{ title: 'Pay Annual Tax', icon: <Receipt size={24} /> }] },
  'social-services': { title: 'Social Services', services: [] },
};

export default function ServiceDetailPage({ params }: { params: { categorySlug: string } }) {
  const { categorySlug } = params;
  
  // ดึงข้อมูลสำหรับหมวดหมู่นี้จากฐานข้อมูลจำลอง
  // หากไม่พบข้อมูล ให้สร้าง title จาก slug และใช้ array ว่างสำหรับ services
  const pageData = MOCK_DATA[categorySlug as keyof typeof MOCK_DATA] 
    || { title: formatTitle(categorySlug), services: [] };

  return (
    <div className="bg-light-gray min-h-screen">
      <Header />
      {/* SubHeader จะแสดงชื่อหมวดหมู่ที่ถูกต้อง */}
      <SubHeader title={pageData.title} />

      <main className="p-4 space-y-3 max-w-md mx-auto pb-32">
        {pageData.services.length > 0 ? (
          // วนลูปสร้าง ServiceDetailCard สำหรับแต่ละบริการย่อย
          pageData.services.map((service, index) => {
            const serviceSlug = createSlug(service.title);
            // สร้าง href ที่ถูกต้องและสมบูรณ์ไปยังหน้ารายละเอียดสุดท้าย
            const finalHref = `/services/${categorySlug}/${serviceSlug}`;
            
            return (
              <ServiceDetailCard 
                key={index}
                title={service.title}
                icon={service.icon}
                href={finalHref} // ส่ง href ที่ถูกต้องเข้าไป
              />
            );
          })
        ) : (
          // แสดงข้อความในกรณีที่ไม่มีบริการย่อยในหมวดหมู่นี้
          <div className="text-center py-12">
            <p className="text-subtle-text">No sub-services found for this category.</p>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}