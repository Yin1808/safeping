export function formatDateTime(value) {
  if (!value) return "Chưa có dữ liệu";

  return new Intl.DateTimeFormat("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    dateStyle: "full",
    timeStyle: "short"
  }).format(new Date(value));
}

export function formatRelativeTime(value) {
  if (!value) return "Chưa từng check-in";

  const seconds = Math.round((new Date(value).getTime() - Date.now()) / 1000);
  const absolute = Math.abs(seconds);
  const formatter = new Intl.RelativeTimeFormat("vi", { numeric: "auto" });

  if (absolute < 60) return formatter.format(seconds, "second");
  if (absolute < 3600) return formatter.format(Math.round(seconds / 60), "minute");
  if (absolute < 86400) return formatter.format(Math.round(seconds / 3600), "hour");
  return formatter.format(Math.round(seconds / 86400), "day");
}

export function nextExpectedCheckIn(value) {
  if (!value) return "Sau lần check-in đầu tiên";

  const safeDays = Number(import.meta.env.VITE_SAFE_DAYS || 3);
  const date = new Date(value);
  date.setDate(date.getDate() + safeDays);
  return formatDateTime(date);
}
