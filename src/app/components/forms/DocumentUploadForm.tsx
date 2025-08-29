// src/components/forms/DocumentUploadForm.tsx
import { InputField } from './InputField';
import { SelectField } from './SelectField';
import { FileUpload } from './FileUpload';

const FormSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <section>
    <h2 className="text-xl font-bold text-dark-text mb-4">{title}</h2>
    <div className="space-y-4">
        {children}
    </div>
  </section>
);

export const DocumentUploadForm = () => {
  const cityOptions = [{ value: '', label: 'Select city' }, { value: 'bkk', label: 'Bangkok' }];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-center text-dark-text">Document Upload</h1>

      <FileUpload 
        label="Applicant's photo for document attachment" 
        id="applicantPhoto"
      />
      <FileUpload 
        label="Copy of house registration" 
        id="houseRegistration"
      />

      <FormSection title="Old card information">
        <div className="grid grid-cols-2 gap-4">
          <SelectField label="Card number" id="oldCardNumber" options={cityOptions} />
          <InputField label="Date card issued" id="oldCardIssuedDate" type="date" />
        </div>
        <InputField label="Expiration date of the card" id="oldCardExpiryDate" type="date" />
      </FormSection>

      <FileUpload 
        label="Old ID card (original)" 
        id="oldIdCard"
      />
    </div>
  );
};