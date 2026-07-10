import {
  Fingerprint,
  HeartPulse,
  LoaderCircle,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  authenticateBiometric,
  hasPlatformAuthenticator,
  isBiometricRegistered,
  registerBiometric,
  removeBiometric,
} from "../services/biometric";

export default function CheckInForm({ onCheckIn, busy }) {
  const [pin, setPin] = useState("");
  const [biometricBusy, setBiometricBusy] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [biometricRegistered, setBiometricRegistered] = useState(
    isBiometricRegistered()
  );
  const [message, setMessage] = useState("");

  useEffect(() => {
    hasPlatformAuthenticator().then(setBiometricAvailable);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    const success = await onCheckIn(pin);

    if (success !== false) {
      setPin("");
    }
  }

  async function handleRegisterBiometric() {
    setMessage("");

    try {
      setBiometricBusy(true);

      /*
       * Kiểm tra PIN trước bằng một lần check-in thật.
       * Chỉ đăng ký sinh trắc học nếu PIN đúng.
       */
      const success = await onCheckIn(pin);

      if (success === false) {
        return;
      }

      await registerBiometric(pin);

      setBiometricRegistered(true);
      setPin("");
      setMessage("Đã bật check-in bằng sinh trắc học trên thiết bị này.");
    } catch (error) {
      if (error.name === "NotAllowedError") {
        setMessage("Bạn đã hủy hoặc thiết bị không cho phép xác thực.");
      } else {
        setMessage(error.message);
      }
    } finally {
      setBiometricBusy(false);
    }
  }

  async function handleBiometricCheckIn() {
    setMessage("");

    try {
      setBiometricBusy(true);

      const savedPin = await authenticateBiometric();
      await onCheckIn(savedPin);
    } catch (error) {
      if (error.name === "NotAllowedError") {
        setMessage("Xác thực đã bị hủy hoặc không được thiết bị cho phép.");
      } else {
        setMessage(error.message);
      }
    } finally {
      setBiometricBusy(false);
    }
  }

  function handleRemoveBiometric() {
    removeBiometric();
    setBiometricRegistered(false);
    setMessage("Đã xóa đăng ký sinh trắc học khỏi thiết bị này.");
  }

  return (
    <div className="mt-6">
      {biometricAvailable && biometricRegistered && (
        <button
          type="button"
          disabled={busy || biometricBusy}
          onClick={handleBiometricCheckIn}
          className="flex h-16 w-full items-center justify-center gap-3 rounded-2xl bg-green-600 px-5 text-lg font-bold text-white shadow-lg shadow-green-600/20 transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {biometricBusy ? (
            <>
              <LoaderCircle className="h-6 w-6 animate-spin" />
              ĐANG XÁC THỰC
            </>
          ) : (
            <>
              <Fingerprint className="h-7 w-7" />
              CHECK-IN BẰNG SINH TRẮC HỌC
            </>
          )}
        </button>
      )}

      <form
        className={biometricRegistered ? "mt-4 space-y-3" : "space-y-3"}
        onSubmit={handleSubmit}
      >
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
            required={!biometricRegistered}
          />
        </label>

        <button
          type="submit"
          disabled={busy || biometricBusy || !pin}
          className="flex h-16 w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 text-lg font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900"
        >
          {busy ? (
            <>
              <LoaderCircle className="h-6 w-6 animate-spin" />
              ĐANG CHECK-IN
            </>
          ) : (
            <>
              <HeartPulse className="h-6 w-6" />
              CHECK-IN BẰNG PIN
            </>
          )}
        </button>
      </form>

      {biometricAvailable && !biometricRegistered && (
        <button
          type="button"
          disabled={!pin || busy || biometricBusy}
          onClick={handleRegisterBiometric}
          className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-green-200 font-semibold text-green-700 transition hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-green-900 dark:text-green-400 dark:hover:bg-green-950/40"
        >
          <ShieldCheck className="h-5 w-5" />
          Bật sinh trắc học trên thiết bị này
        </button>
      )}

      {biometricRegistered && (
        <button
          type="button"
          onClick={handleRemoveBiometric}
          className="mx-auto mt-3 flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-500 hover:text-red-600"
        >
          <Trash2 className="h-4 w-4" />
          Xóa sinh trắc học khỏi thiết bị
        </button>
      )}

      {message && (
        <p className="mt-3 rounded-xl bg-slate-100 p-3 text-center text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          {message}
        </p>
      )}
    </div>
  );
}