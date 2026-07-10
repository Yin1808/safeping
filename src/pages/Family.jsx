import { ArrowLeft, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
import StatusCard from "../components/StatusCard";
import { getStatus } from "../services/api";

const ownerName = import.meta.env.VITE_OWNER_NAME || "Yin Yin";

export default function Family() {
  const [lastCheckIn, setLastCheckIn] = useState(null);
  const [loading, setLoading] = useState(true);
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
    const timer = window.setInterval(refresh, 5 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, [refresh]);

  return (
    <main className="min-h-screen px-4 py-8 sm:py-12">
      <div className="mx-auto w-full max-w-md">
        <Link
          to="/"
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Trang chủ
        </Link>

        <div className="rounded-[2rem] bg-white p-5 shadow-2xl shadow-slate-900/10 dark:bg-slate-900">
          <header className="mb-6 text-center">
            <div className="text-6xl" aria-hidden="true">💚</div>
            <h1 className="mt-3 text-3xl font-black tracking-tight">{ownerName}</h1>
            <p className="mt-2 text-sm text-slate-500">
              Trang trạng thái dành cho bạn bè và người thân
            </p>
          </header>

          <StatusCard lastCheckIn={lastCheckIn} loading={loading} />

          {error && (
            <p className="mt-4 rounded-2xl bg-red-50 p-3 text-center text-sm font-medium text-red-700 dark:bg-red-950/50 dark:text-red-300">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={refresh}
            className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RefreshCw className="h-5 w-5" />
            Cập nhật trạng thái
          </button>
        </div>

        <p className="mt-5 text-center text-xs leading-5 text-slate-500">
          Khi trạng thái đỏ, hãy gọi điện hoặc liên hệ trực tiếp. Trong trường hợp
          khẩn cấp, hãy liên hệ cơ quan hỗ trợ tại địa phương.
        </p>
      </div>
    </main>
  );
}
