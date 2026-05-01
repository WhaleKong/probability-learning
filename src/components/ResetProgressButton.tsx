import { resetProgress } from "../lib/progress";

export default function ResetProgressButton() {
  return (
    <button
      type="button"
      className="focus-ring rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 dark:border-red-900 dark:bg-red-950 dark:text-red-200 dark:hover:bg-red-900"
      onClick={() => {
        if (window.confirm("ลบ progress ทั้งหมดหรือไม่? การกระทำนี้ย้อนกลับไม่ได้")) {
          resetProgress();
        }
      }}
    >
      ลบ progress ทั้งหมด
    </button>
  );
}
