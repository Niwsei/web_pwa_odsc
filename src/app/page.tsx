// app/page.tsx
import { redirect } from 'next/navigation';

export default function RootPage() {
  // ร่ายมนตราแห่งการเปลี่ยนเส้นทาง
  // ส่งผู้ใช้ไปยังหน้า login ทันทีที่มาถึงหน้านี้
  redirect('/login');

  // โดยปกติแล้ว Component นี้จะไม่เคยถูก render ออกมาให้เห็น
  // เพราะการ redirect จะเกิดขึ้นก่อน
  // แต่เราสามารถ return null หรือ JSX ว่างเปล่าไว้ได้
  return null;
}