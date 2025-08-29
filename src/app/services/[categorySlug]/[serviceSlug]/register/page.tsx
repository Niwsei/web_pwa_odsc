// เส้นทางไฟล์: src/app/services/[categorySlug]/[serviceSlug]/register/page.tsx
'use client';

import { use, useState } from 'react';
import { Header } from '@/app/components/Header';
import { SubHeader } from '@/app/components/SubHeader';
import { InputField } from '@/app/components/forms/InputField';
import { SelectField } from '@/app/components/forms/SelectField';
import { ChevronRight, ArrowLeft } from 'lucide-react'; // <--- อัญเชิญ ArrowLeft
import { DocumentUploadForm } from '@/app/components/forms/DocumentUploadForm';
import { MultiStepIndicator } from '@/app/components/forms/MultiStepIndicator';

// คอมโพเนนต์สำหรับแบ่งส่วนของฟอร์ม (ยังคงมีประโยชน์สำหรับ Step 1)
const FormSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <section className="space-y-4 pt-8 first:pt-0">
    <h2 className="text-center font-bold text-dark-text mb-6">{title}</h2>
    <div className="space-y-4">
        {children}
    </div>
  </section>
);

// ฟังก์ชันแปลง slug เป็น Title
const formatTitle = (slug: string) => {
  if (!slug) return '';
  return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

export default function RegistrationFormPage({ params }: { params: Promise<{ serviceSlug: string }> }) {
  const resolvedParams = use(params);
  const pageTitle = "New " + formatTitle(resolvedParams.serviceSlug).replace("Application", "").trim();

  // === ผู้ควบคุมการเดินทาง (คงเดิม) ===
  const [step, setStep] = useState(1);
  const steps = ["Applicant Information", "Document Upload"];

  const handleNext = () => setStep(prev => Math.min(prev + 1, steps.length));
  const handleBack = () => setStep(prev => Math.max(prev - 1, 1));
  // ===================================

  // ข้อมูลจำลองสำหรับ Select Fields (จำเป็นสำหรับ Step 1)
  const cityOptions = [{ value: '', label: 'Select city' }, { value: 'bkk', label: 'Bangkok' }];
  const provinceOptions = [{ value: '', label: 'Select province' }, { value: 'bkk', label: 'Bangkok' }];
  const countryOptions = [{ value: '', label: 'Select country' }, { value: 'th', label: 'Thailand' }];

  return (
    
    <div className="bg-white min-h-screen">
      <Header />
      <SubHeader title={pageTitle} />
      
      <div className="bg-light-gray p-6 text-center border-b border-border-soft">
        <MultiStepIndicator steps={steps} currentStep={step} />
      </div>
      
      <main className="p-4 max-w-md mx-auto pb-28 animate-fade-in">
        <form className="space-y-8">
          
          {/* === มิติที่ 1: แสดงผลเมื่อ step คือ 1 === */}
          {step === 1 && (
            <>
              <FormSection title="Applicant Information">
                <InputField label="Applicant's name" id="applicantName" placeholder="Enter name" />
                <InputField label="Applicant's surname" id="applicantSurname" placeholder="Enter surname" />
                <InputField label="Previous name" id="previousName" placeholder="Enter name" />
                <InputField label="Previous surname" id="previousSurname" placeholder="Enter surname" />
                <InputField label="Date of birth" id="dob" placeholder="dd/mm/yyyy" type="date" />
                <InputField label="Place of birth" id="pob" placeholder="Enter place of birth" />
                <div className="grid grid-cols-3 gap-4">
                  <SelectField label="City" id="birthCity" options={cityOptions} />
                  <SelectField label="Province" id="birthProvince" options={provinceOptions} />
                  <SelectField label="Country" id="birthCountry" options={countryOptions} />
                </div>
                <InputField label="Height" id="height" placeholder="Enter occupation" />
                <InputField label="Ethnicity" id="ethnicity" placeholder="Enter ethnicity" />
                <InputField label="Nationality" id="nationality" placeholder="Enter nationality" />
                <InputField label="Religion" id="religion" placeholder="Enter religion" />
              </FormSection>

              <FormSection title="Employment Information">
                <div className="grid grid-cols-2 gap-4">
                  <InputField label="Employer's name" id="employerName" placeholder="Enter current workplace"/>
                  <InputField label="Phone number" id="employerPhone" placeholder="Work phone number" type="tel"/>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <InputField label="Job position" id="jobPosition" placeholder="Enter job position"/>
                  <InputField label="Responsibilities" id="responsibilities" placeholder="Enter responsibilities"/>
                </div>
                <InputField label="Reason for travel" id="travelReason" placeholder="Enter reason for travel" />
                <InputField label="Country of travel destination" id="travelDestination" placeholder="Enter the name of the country you will travel to" />
                <InputField label="Country of transit" id="travelTransit" placeholder="Enter the name of the country you will transit through" />
              </FormSection>

              <FormSection title="Emergency contact">
                <div className="grid grid-cols-2 gap-4">
                  <InputField label="Name" id="emergencyName" placeholder="Enter the name"/>
                  <InputField label="Surname" id="emergencySurname" placeholder="Enter the surname"/>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <InputField label="ID card number" id="emergencyId" placeholder="Enter ID card number"/>
                  <InputField label="Phone number" id="emergencyPhone" placeholder="Enter phone number" type="tel"/>
                </div>
                <InputField label="Relationship" id="relationship" placeholder="How is this person related to you?"/>
                <InputField label="Current address" id="currentAddress" placeholder="Enter current address"/>
                <div className="grid grid-cols-2 gap-4">
                    <SelectField label="City" id="currentCity" options={cityOptions} />
                    <SelectField label="Province" id="currentProvince" options={provinceOptions} />
                </div>
              </FormSection>
            </>
          )}

          {/* === มิติที่ 2: แสดงผลเมื่อ step คือ 2 === */}
          {step === 2 && <DocumentUploadForm />}

        </form>
      </main>

      {/* === Footer ที่เปลี่ยนแปลงตามการเดินทาง === */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-t border-border-soft pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-md mx-auto p-4">
          {step === 1 && (
            <button onClick={handleNext} className="w-full flex items-center justify-center gap-2 bg-primary-teal text-white font-bold py-3 rounded-xl shadow-lg shadow-primary-teal/30 hover:opacity-90 transition-all">
              <span>Next</span>
              <ChevronRight size={20} />
            </button>
          )}
          {step === 2 && (
            <div className="flex items-center gap-4">
              <button onClick={handleBack} className="w-1/3 flex items-center justify-center gap-2 bg-gray-200 text-dark-text font-bold py-3 rounded-xl hover:bg-gray-300 transition-all">
                <ArrowLeft size={20} />
                <span>Return</span>
              </button>
              <button className="w-2/3 flex items-center justify-center gap-2 bg-primary-teal text-white font-bold py-3 rounded-xl shadow-lg shadow-primary-teal/30 hover:opacity-90 transition-all">
                <span>Send the document</span>
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}