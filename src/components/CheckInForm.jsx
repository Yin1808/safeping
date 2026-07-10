import { HeartPulse, LoaderCircle } from "lucide-react";
import { useState } from "react";

export default function CheckInForm({ onCheckIn, busy }) {
  const [pin, setPin] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    await onCheckIn(pin);
    setPin("");
  }

  return (
    <form className="mt-6 space-y-3" onSubmit={handleSubmit}>
      <label className="block">
        <span className="sr-only">Mã PIN</span>
        <input
          type="password"
          inputMode="numeric"
          autoComplete="current-password"
          value={pin}
          onChange={(event) => setPin(event.target.value)}
          placeholder="Nhập PIN để check-in"
          className="h-14 w-full rounded-2xl border border-slate-200 bg-white px-4 text-center text-lg text-slate-900 shadow-sm transition placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          required
        />
      </label>

      <button
        type="submit"
        disabled={busy}
        className="flex h-16 w-full items-center justify-center gap-2 rounded-2xl bg-green-600 px-5 text-lg font-bold text-white shadow-lg shadow-green-600/20 transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy ? (
          <>
            <LoaderCircle className="h-6 w-6 animate-spin" />
            ĐANG CHECK-IN
          </>
        ) : (
          <>
            <HeartPulse className="h-6 w-6" />
            TÔI VẪN AN TOÀN
          </>
        )}
      </button>
    </form>
  );
}
