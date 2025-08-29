// src/components/forms/TimeSelector.tsx
'use client';

import { Dispatch, SetStateAction, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ข้อมูลจำลอง - ในโลกจริงจะมาจาก API
const timeData = [
  { hour: '09:00', slots: [
    { time: '09:00', status: 'empty' }, { time: '09:10', status: 'empty' },
    { time: '09:20', status: 'empty' }, { time: '09:30', status: 'empty' },
    { time: '09:40', status: 'not empty' }, { time: '09:50', status: 'empty' },
  ]},
  { hour: '10:00', slots: [{ time: '10:00', status: 'empty' }] },
  { hour: '11:00', slots: [] },
  { hour: '12:00', slots: [{ time: '12:30', status: 'empty' }] },
  // ... add more hours
];

interface Slot {
  time: string;
  status: string;
}

interface TimeSlotProps {
  time: string;
  status: string;
  isSelected: boolean;
  onSelect: (time: string) => void;
}


interface HourAccordionProps {
  hour: string;
  slots: Slot[];
   openHour: string;
  setOpenHour: Dispatch<SetStateAction<string>>
  selectedTime: string | null;
  setSelectedTime: (time: string) => void;
}

const TimeSlot = ({ time, status, isSelected, onSelect }: TimeSlotProps) => (
  <button
    type="button"
    disabled={status === 'not empty'}
    onClick={() => onSelect(time)}
    className={`
      p-2 rounded-lg text-center transition-all duration-200
      ${status === 'not empty' ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : ''}
      ${status === 'empty' && isSelected ? 'bg-primary-teal text-white border border-primary-teal' : ''}
      ${status === 'empty' && !isSelected ? 'bg-white border border-border-soft hover:border-primary-teal' : ''}
    `}
  >
    <p className="font-semibold text-sm">{time.split(':')[1]}</p>
    <p className={`text-xs ${isSelected ? 'text-white/80' : 'text-subtle-text'}`}>
      {status === 'not empty' ? 'Not empty' : 'Empty'}
    </p>
  </button>
);

const HourAccordion = ({ hour, slots, openHour, setOpenHour, selectedTime, setSelectedTime }: HourAccordionProps) => {
  const isOpen = openHour === hour;

  return (
    <div className="border border-border-soft rounded-lg">
      <button
        type="button"
        onClick={() => setOpenHour(openHour => isOpen ? '' : hour)}
        className="w-full flex justify-between items-center p-3 text-left"
      >
        <span className="font-semibold">{hour}</span>
        <ChevronDown className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-4 gap-2 p-3 border-t border-border-soft">
              {slots.map((slot: Slot) => (
                <TimeSlot 
                  key={slot.time} 
                  time={slot.time} 
                  status={slot.status}
                  isSelected={selectedTime === slot.time}
                  onSelect={setSelectedTime}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const TimeSelector = ({ onClose, onRecord }: { onClose: () => void, onRecord: (time: string) => void }) => {
  const [openHour, setOpenHour] = useState(timeData[0].hour);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const handleRecord = () => {
    if (selectedTime) {
      onRecord(selectedTime);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-dark-text mb-6">Select time</h2>
      
      <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-2">
        {timeData.map(data => (
          <HourAccordion 
            key={data.hour} 
            {...data}
            openHour={openHour}
            setOpenHour={setOpenHour}
            selectedTime={selectedTime}
            setSelectedTime={setSelectedTime}
          />
        ))}
      </div>
      
      <div className="flex items-center gap-4 mt-6">
        <button
          type="button"
          onClick={onClose}
          className="w-full font-bold py-3 rounded-xl border-2 border-border-soft text-dark-text hover:bg-gray-100 transition-all"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleRecord}
          disabled={!selectedTime}
          className="w-full font-bold py-3 rounded-xl bg-primary-teal text-white shadow-lg shadow-primary-teal/30 hover:opacity-90 transition-all disabled:bg-gray-300 disabled:shadow-none"
        >
          Record
        </button>
      </div>
    </div>
  );
};