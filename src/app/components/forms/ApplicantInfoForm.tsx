// src/components/forms/ApplicantInfoForm.tsx
import { InputField } from './InputField';
import { SelectField } from './SelectField';

// คอมโพเนนต์สำหรับแบ่งส่วนของฟอร์ม (อาจจะย้ายไปไฟล์แยกในอนาคต)
const FormSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <section>
    <h2 className="text-center font-bold text-dark-text mb-6">{title}</h2>
    <div className="space-y-4">
        {children}
    </div>
  </section>
);

export const ApplicantInfoForm = () => {
    // ข้อมูลจำลองสำหรับ Select Fields
    const cityOptions = [{ value: '', label: 'Select city' }, { value: 'bkk', label: 'Bangkok' }];
    const provinceOptions = [{ value: '', label: 'Select province' }, { value: 'bkk', label: 'Bangkok' }];
    const countryOptions = [{ value: '', label: 'Select country' }, { value: 'th', label: 'Thailand' }];

    return (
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
    );
}