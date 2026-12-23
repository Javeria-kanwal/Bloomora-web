import { CheckCircle2, Info, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] sm:w-auto pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#292929] text-[#FFFDF8] shadow-xl border border-[#FFFDF8]/10 animate-fade-slide-up"
        >
          {toast.type === 'info' ? (
            <Info className="w-4 h-4 text-[#F4DDE2] shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#A8B5A0] shrink-0" />
          )}
          <span className="text-sm leading-snug flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-[#FFFDF8]/60 hover:text-[#FFFDF8] p-0.5 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
