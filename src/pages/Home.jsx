import { ExternalLink, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
import CheckInForm from "../components/CheckInForm";
import StatusCard from "../components/StatusCard";
import { checkIn, getStatus } from "../services/api";

const ownerName = import.meta.env.VITE_OWNER_NAME || "Yin Yin";

export default function Home() {
  const [lastCheckIn, setLastCheckIn] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getStatus();
      setLastCheckIn(data.lastCheckIn || null);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function handleCheckIn(pin) {
  setBusy(true);
  setError("");
  setNotice("");

  try {
    const data = await checkIn(pin);

    setLastCheckIn(
      data.lastCheckIn ||
      data.time ||
      new Date().toISOString()
    );

    setNotice(
      "Check-in thành công. Người thân đã có thể thấy trạng thái mới."
    );

    return true;
  } catch (requestError) {
    setError(
      requestError.message === "Wrong PIN"
        ? "PIN không đúng."
        : requestError.message
    );

    return false;
  } finally {
    setBusy(false);
  }
}

  return (
    <main className="min-h-screen px-4 py-8 sm:py-12">
      <div className="mx-auto w-full max-w-md">
        <header className="mb-6 text-center">
          <div className="text-6xl" aria-hidden="true">💚</div>
          <h1 className="mt-3 text-4xl font-black tracking-tight">SafePing</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Xin chào, {ownerName}
          </p>
        </header>

        <div className="rounded-[2rem] bg-white p-5 shadow-2xl shadow-slate-900/10 dark:bg-slate-900">
          <StatusCard lastCheckIn={lastCheckIn} loading={loading} />

          {notice && (
            <p className="mt-4 rounded-2xl bg-green-50 p-3 text-center text-sm font-medium text-green-700 dark:bg-green-950/50 dark:text-green-300">
              {notice}
            </p>
          )}

          {error && (
            <p className="mt-4 rounded-2xl bg-red-50 p-3 text-center text-sm font-medium text-red-700 dark:bg-red-950/50 dark:text-red-300">
              {error}
            </p>
          )}

          <CheckInForm onCheckIn={handleCheckIn} busy={busy} />

          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={refresh}
              className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RefreshCw className="h-4 w-4" />
              Làm mới
            </button>

            <Link
              to="/family"
              className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-green-700 transition hover:bg-green-50 dark:text-green-400 dark:hover:bg-green-950/40"
            >
              Trang người thân
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <p className="mt-5 text-center text-xs leading-5 text-slate-500">
          SafePing hỗ trợ liên lạc, nhưng không thay thế dịch vụ khẩn cấp.
        </p>
      </div>
    </main>
  );
}
