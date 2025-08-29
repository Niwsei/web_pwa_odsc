// เส้นทางไฟล์: src/app/booking/page.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // อัญเชิญศาสตร์แห่งการเคลื่อนไหว
import { Header } from '@/app/components/Header';
import { SubHeader } from '@/app/components/SubHeader';
import { BottomNav } from '@/app/components/BottomNav';
import { RadioGroup } from '@/app/components/forms/RadioGroup';
import { PickerInput } from '@/app/components/forms/PickerInput';
import { RequiredLabel } from '@/app/components/forms/RequiredLabel';
import { Modal } from '@/app/components/Modal';
import { TimeSelector } from '@/app/components/forms/TimeSelector';
import { BookingConfirmation } from '@/app/components/BookingConfirmation';
import { Calendar, Clock, ChevronDown } from 'lucide-react';

// ฐานข้อมูลจำลองสำหรับแสดงผลเมื่อการจองสำเร็จ
const MOCK_APPOINTMENT_DATA = {
  bookingId: "100",
  name: "KhamBo SyBounhueng",
  phone: "020 99100102",
  date: "Thursday, August 21, 2025",
  time: "14:00 pm.",
  center: "Vientiane Capital",
  address: "Vientiane Capital, Chanthabouly District, Sibounhueng Village"
};

export default function BookingPage() {
  // === State สำหรับจัดการข้อมูลในฟอร์ม ===
  const [disability, setDisability] = useState('No');
  
  // === State สำหรับควบคุมประตูมิติ (Modal) ===
  const [isTimeModalOpen, setIsTimeModalOpen] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // === State สำหรับควบคุมการแปลงโฉมหน้าจอ ===
  const [isBookingSuccess, setIsBookingSuccess] = useState(false);

  // ข้อมูลจำลองสำหรับ Dropdowns
  const serviceOptions = [{ value: 'passport', label: 'Passport' }];
  const locationOptions = [{ value: 'vientiane', label: 'Vientiane capital' }];
  const cityOptions = [{ value: 'chanthabouly', label: 'Chanthabouly District' }];

  // ฟังก์ชันจัดการเมื่อกดปุ่ม Book Now
  const handleBookNow = (e: React.FormEvent) => {
    e.preventDefault(); // ป้องกันการรีเฟรชหน้า
    // ในโลกแห่งความเป็นจริง: ท่านจะส่งข้อมูลฟอร์มทั้งหมดไปยัง API ณ จุดนี้
    // เมื่อ API ตอบกลับว่าสำเร็จ:
    console.log("Booking Submitted!");
    setIsBookingSuccess(true);
  };

  return (
    // ใช้ Fragment (<>) เพื่อให้ Modal สามารถอยู่เป็นพี่น้องกับหน้าหลักได้
    <>
      <div className="bg-light-gray min-h-screen">
        <Header />
        <SubHeader title="Book Appointment" />
        
        <main className="p-4 max-w-md mx-auto pb-28">
          {/* AnimatePresence จะจัดการ Animation ระหว่างการเปลี่ยนหน้า */}
          <AnimatePresence mode="wait">
            {!isBookingSuccess ? (
              // === มิติที่ 1: หน้าฟอร์มการจอง ===
              <motion.form
                key="booking-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                onSubmit={handleBookNow}
                className="bg-white p-6 rounded-2xl shadow-sm space-y-5"
              >
                <div>
                  <RequiredLabel htmlFor="name">Name</RequiredLabel>
                  <input id="name" placeholder="Enter name" className="block w-full rounded-lg border border-border-soft bg-white px-3 py-2 text-dark-text placeholder-gray-400 shadow-sm focus:border-primary-teal focus:outline-none focus:ring-1 focus:ring-primary-teal sm:text-sm" />
                </div>
                <div>
                  <RequiredLabel htmlFor="surname">Surname</RequiredLabel>
                  <input id="surname" placeholder="Enter surname" className="block w-full rounded-lg border border-border-soft bg-white px-3 py-2 text-dark-text placeholder-gray-400 shadow-sm focus:border-primary-teal focus:outline-none focus:ring-1 focus:ring-primary-teal sm:text-sm" />
                </div>
                <div>
                  <RequiredLabel htmlFor="phone">Phone number</RequiredLabel>
                  <input id="phone" placeholder="020 2345 6789" type="tel" className="block w-full rounded-lg border border-border-soft bg-white px-3 py-2 text-dark-text placeholder-gray-400 shadow-sm focus:border-primary-teal focus:outline-none focus:ring-1 focus:ring-primary-teal sm:text-sm" />
                </div>

                <RadioGroup 
                  label="Do you have any physical disabilities or health issues?"
                  options={['Yes', 'No']}
                  name="disability"
                  value={disability}
                  onChange={setDisability}
                />
                
                <PickerInput 
                  label="Select the date you want to book"
                  icon={<Calendar size={20} className="text-subtle-text" />}
                  placeholder="Select a date"
                />
                
                <div onClick={() => setIsTimeModalOpen(true)}>
                  <PickerInput 
                    label="Select time"
                    icon={<Clock size={20} className="text-subtle-text" />}
                    placeholder={selectedTime || "Select a time"}
                  />
                </div>

                <div>
                  <RequiredLabel htmlFor="service">Select a service location</RequiredLabel>
                   <div className="relative">
                      <select id="service" className="appearance-none block w-full rounded-lg border border-border-soft bg-white px-3 py-2.5 text-dark-text shadow-sm focus:border-primary-teal focus:outline-none focus:ring-1 focus:ring-primary-teal sm:text-sm">
                        {serviceOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    </div>
                </div>
                <div>
                  <RequiredLabel htmlFor="location">Select a service location</RequiredLabel>
                   <div className="relative">
                      <select id="location" className="appearance-none block w-full rounded-lg border border-border-soft bg-white px-3 py-2.5 text-dark-text shadow-sm focus:border-primary-teal focus:outline-none focus:ring-1 focus:ring-primary-teal sm:text-sm">
                        {locationOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    </div>
                </div>
                <div>
                  <RequiredLabel htmlFor="city">City</RequiredLabel>
                   <div className="relative">
                      <select id="city" className="appearance-none block w-full rounded-lg border border-border-soft bg-white px-3 py-2.5 text-dark-text shadow-sm focus:border-primary-teal focus:outline-none focus:ring-1 focus:ring-primary-teal sm:text-sm">
                        {cityOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    </div>
                </div>
                <div>
                  <RequiredLabel htmlFor="serviceCenter">Service Center</RequiredLabel>
                  <input id="serviceCenter" placeholder="City Administration Office of Vientiane Capital" className="block w-full rounded-lg border border-border-soft bg-white px-3 py-2 text-dark-text placeholder-gray-400 shadow-sm focus:border-primary-teal focus:outline-none focus:ring-1 focus:ring-primary-teal sm:text-sm" />
                </div>

                <div className="pt-4">
                  <button type="submit" className="w-full bg-primary-teal text-white font-bold py-3.5 rounded-xl shadow-lg shadow-primary-teal/30 hover:opacity-90 transition-all">
                    Book Now
                  </button>
                </div>
              </motion.form>
            ) : (
              // === มิติที่ 2: หน้าแสดงผลการยืนยัน ===
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <BookingConfirmation data={MOCK_APPOINTMENT_DATA} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
        
        <BottomNav />
      </div>

      {/* ประตูมิติสู่กาลเวลา (จะแสดงผลเมื่อ isTimeModalOpen เป็น true) */}
      <Modal isOpen={isTimeModalOpen} onClose={() => setIsTimeModalOpen(false)}>
        <TimeSelector 
          onClose={() => setIsTimeModalOpen(false)}
          onRecord={(time) => {
            setSelectedTime(time);
            setIsTimeModalOpen(false);
          }}
        />
      </Modal>
    </>
  );
}