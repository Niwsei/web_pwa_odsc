// src/components/BookingConfirmation.tsx
import QRCode from "react-qr-code";
import { Notice } from "./Notice";
import { DetailRow } from "./DetailRow";
import { Printer, Download } from "lucide-react";


interface BookingData {
  bookingId: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  center: string;
  address: string;
  // Add other properties as needed
}
export const BookingConfirmation = ({ data }: { data: BookingData }) => {
  const qrCodeData = JSON.stringify({ bookingId: data.bookingId, name: data.name });

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-dark-text">Your Appointment</h1>
        <p className="text-subtle-text mt-1">Note: Please show this receipt at ODSC reception</p>
      </div>

      <Notice 
        title="Important Information"
        message="Please arrive 10 minutes before your appointment time. If you miss your slot, please join the regular queue."
      />

      <div className="bg-white p-4 border border-border-soft rounded-lg flex justify-center">
        <QRCode value={qrCodeData} size={200} />
      </div>

      <dl className="divide-y divide-border-soft">
        <DetailRow label="Booking ID" value={data.bookingId} />
        <DetailRow label="Name and Surname" value={data.name} />
        <DetailRow label="Phone Number" value={data.phone} />
        <DetailRow label="Appointment date" value={data.date} />
        <DetailRow label="Times" value={data.time} />
        <DetailRow label="Service Center" value={data.center} />
        <DetailRow label="Address" value={<div className="pl-4">{data.address}</div>} />
      </dl>

      <div className="flex items-center gap-4 pt-2">
        <button className="w-full flex items-center justify-center gap-2 font-bold py-3 rounded-xl border-2 border-border-soft text-dark-text hover:bg-gray-100 transition-all">
          <Printer size={20} />
          <span>Print Receipt</span>
        </button>
        <button className="w-full flex items-center justify-center gap-2 bg-primary-teal text-white font-bold py-3 rounded-xl shadow-lg shadow-primary-teal/30 hover:opacity-90 transition-all">
          <Download size={20} />
          <span>Download</span>
        </button>
      </div>
    </div>
  );
};