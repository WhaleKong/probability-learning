type ProgressBarProps = {
  completed: number;
  total: number;
  label?: string;
};

export default function ProgressBar({ completed, total, label }: ProgressBarProps) {
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3 text-sm text-slate-600 dark:text-slate-300">
        <span>{label ?? "Progress"}</span>
        <span className="font-medium text-slate-900 dark:text-white">
          {completed}/{total} บท
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-signal-500 transition-all"
          style={{ width: `${percent}%` }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
