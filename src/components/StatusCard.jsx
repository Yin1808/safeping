import { CalendarClock, Clock3 } from "lucide-react";
import { getStatusInfo } from "../utils/status";
import {
  formatDateTime,
  formatRelativeTime,
  nextExpectedCheckIn
} from "../utils/time";

export default function StatusCard({ lastCheckIn, loading }) {
  const status = getStatusInfo(lastCheckIn);

  return (
    <section
      aria-live="polite"
      className={`rounded-3xl border p-6 transition ${status.panelClass}`}
    >
      <div className="text-center">
        <div className="text-5xl" aria-hidden="true">
          {loading ? "⏳" : status.icon}
        </div>

        <p
          className={`mt-4 text-3xl font-black tracking-tight ${
            loading ? "text-slate-500" : status.className
          }`}
        >
          {loading ? "ĐANG TẢI" : status.label}
        </p>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {loading ? "Đang lấy trạng thái mới nhất…" : status.message}
        </p>
      </div>

      <div className="mt-6 space-y-4 rounded-2xl bg-white/70 p-4 dark:bg-slate-950/50">
        <div className="flex items-start gap-3">
          <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Check-in gần nhất
            </p>
            <p className="mt-1 font-semibold">{formatRelativeTime(lastCheckIn)}</p>
            <p className="mt-0.5 text-sm text-slate-500">
              {formatDateTime(lastCheckIn)}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Dự kiến check-in tiếp
            </p>
            <p className="mt-1 text-sm font-medium">
              {nextExpectedCheckIn(lastCheckIn)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
