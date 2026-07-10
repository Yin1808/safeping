const DAY = 24 * 60 * 60 * 1000;

export function getStatusInfo(lastCheckIn) {
  const safeDays = Number(import.meta.env.VITE_SAFE_DAYS || 3);
  const graceDays = Number(import.meta.env.VITE_GRACE_DAYS || 1);

  if (!lastCheckIn) {
    return {
      level: "unknown",
      label: "CHƯA CÓ DỮ LIỆU",
      message: "Chưa có lần check-in nào.",
      icon: "⚪",
      className: "text-slate-500",
      panelClass: "border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900"
    };
  }

  const elapsedDays = (Date.now() - new Date(lastCheckIn).getTime()) / DAY;

  if (elapsedDays < safeDays) {
    return {
      level: "safe",
      label: "AN TOÀN",
      message: "Lần check-in vẫn còn trong thời hạn.",
      icon: "🟢",
      className: "text-green-600 dark:text-green-400",
      panelClass: "border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950/40"
    };
  }

  if (elapsedDays < safeDays + graceDays) {
    return {
      level: "warning",
      label: "NÊN CHECK-IN",
      message: "Đã đến thời điểm check-in tiếp theo.",
      icon: "🟡",
      className: "text-amber-600 dark:text-amber-400",
      panelClass: "border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/40"
    };
  }

  return {
    level: "danger",
    label: "HÃY LIÊN HỆ",
    message: "Đã quá thời gian gia hạn. Người thân nên chủ động liên hệ.",
    icon: "🔴",
    className: "text-red-600 dark:text-red-400",
    panelClass: "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/40"
  };
}
