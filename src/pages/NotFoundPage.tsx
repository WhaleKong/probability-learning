import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-signal-600 dark:text-signal-500">404</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">ไม่พบบทเรียนหรือหน้าที่ต้องการ</h1>
        <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
          ลิงก์นี้อาจยังเป็น coming soon หรือไม่มีอยู่ใน curriculum
        </p>
        <Link
          to="/"
          className="focus-ring mt-8 inline-flex rounded-lg bg-signal-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-signal-600"
        >
          กลับหน้าแรก
        </Link>
      </div>
    </div>
  );
}
