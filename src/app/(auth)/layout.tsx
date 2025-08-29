// app/(auth)/layout.tsx
import React from 'react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Layout นี้ทำหน้าที่เพียงแค่แสดงผล children ที่ส่งเข้ามา
  // โดยไม่มีองค์ประกอบอื่นๆ เช่น Header หรือ Footer
  return <>{children}</>;
}