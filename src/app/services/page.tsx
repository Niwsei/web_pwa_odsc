// src/app/services/page.tsx
import { Header } from '../components/Header';
import Link from 'next/link'; // <--- อัญเชิญ Link
import { BottomNav } from '../components/BottomNav';
import { Search } from 'lucide-react';

// Mock Data - ในโลกแห่งความเป็นจริง ข้อมูลนี้จะมาจาก API
const serviceItems = [
  "CIVIL REGISTRATION SERVICES",
  "BUSINESS REGISTRATION SERVICES",
  "LAND AND PROPERTY SERVICES",
  "TAX AND REVENUE SERVICES",
  "SOCIAL SERVICES",
  "IMMIGRATION SERVICES",
];

const ServiceCard = ({ title, href }: { title: string, href: string }) => (
  <Link href={href} className="block group">
    <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-4 border border-border-soft transition-all duration-300 group-hover:shadow-lg group-hover:border-primary-teal group-hover:-translate-y-1">
      <div className="w-12 h-12 bg-blue-100 rounded-full transition-colors duration-300 group-hover:bg-teal-100"></div>
      <span className="font-semibold text-dark-text text-sm tracking-wide">{title}</span>
    </div>
  </Link>
);

export default function ServicesPage() {
    const createSlug = (title: string) => {
    return title.toLowerCase().replace(/\s+/g, '-')};
  return (
    <div className="bg-light-gray min-h-screen">
      <Header />
      
      <main className="pb-32"> {/* เพิ่ม padding-bottom เพื่อไม่ให้โดน BottomNav บัง */}
        <div className="bg-white p-4 text-center border-b border-border-soft">
          <h1 className="text-lg font-semibold text-dark-text">Service Center</h1>
        </div>

        <div className="p-4 space-y-4 max-w-md mx-auto">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-subtle-text" size={20} />
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full bg-white border border-border-soft rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-teal"
            />
          </div>

          {/* Featured Card */}
          <div className="bg-gradient-to-br from-primary-teal to-teal-400 text-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold">Government Services</h2>
            <p className="mt-1 opacity-90">Access all government services in one place</p>
          </div>

          {/* Service List */}
         <div className="space-y-3">
            {serviceItems.map((service, index) => (
              <ServiceCard 
                key={index} 
                title={service} 
                href={`/services/${createSlug(service)}`} // สร้าง URL แบบไดนามิก
              />
            ))}
          </div>

          {/* Appointment Button */}
          <button className="w-full bg-primary-teal text-white font-bold py-4 rounded-xl shadow-md hover:opacity-90 transition-opacity">
            Appointment booking
          </button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}