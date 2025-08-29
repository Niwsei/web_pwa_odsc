// next.config.mjs
import withPWAInit from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public", // ปลายทางของ service worker และไฟล์อื่นๆ
  disable: process.env.NODE_ENV === "development", // ปิดการทำงานในโหมด development เพื่อไม่ให้รบกวน HMR
  register: true, // ลงทะเบียน service worker โดยอัตโนมัติ
  skipWaiting: true, // บังคับให้ service worker ใหม่ทำงานทันที
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  // ... การตั้งค่า Next.js อื่นๆ ของท่านอาจจะอยู่ที่นี่
};

export default withPWA(nextConfig);