// src/components/Notice.tsx
import { AlertTriangle } from 'lucide-react';

interface NoticeProps {
  title: string;
  message: string;
}

export const Notice = ({ title, message }: NoticeProps) => (
  <div className="rounded-lg bg-yellow-50 p-4 border border-yellow-200">
    <div className="flex">
      <div className="flex-shrink-0">
        <AlertTriangle className="h-5 w-5 text-yellow-400" aria-hidden="true" />
      </div>
      <div className="ml-3">
        <h3 className="text-sm font-medium text-yellow-800">{title}</h3>
        <div className="mt-1 text-sm text-yellow-700">
          <p>{message}</p>
        </div>
      </div>
    </div>
  </div>
);