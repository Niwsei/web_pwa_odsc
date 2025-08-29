// src/components/DetailRow.tsx
export const DetailRow = ({ label, value }: { label: string, value: React.ReactNode }) => (
  <div className="flex justify-between items-start py-2">
    <dt className="text-sm text-subtle-text">{label}:</dt>
    <dd className="text-sm font-semibold text-dark-text text-right">{value}</dd>
  </div>
);