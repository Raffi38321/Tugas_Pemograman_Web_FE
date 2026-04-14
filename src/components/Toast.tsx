import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, X } from "lucide-react";

export type ToastType = "success" | "error";

interface ToastProps {
  message: string;
  type: ToastType;
  onClose: () => void;
}

const Toast = ({ message, type, onClose }: ToastProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // trigger enter animation
    const t1 = setTimeout(() => setVisible(true), 10);
    // auto close after 3s
    const t2 = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300);
    }, 3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border transition-all duration-300 max-w-sm
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
        ${type === "success" ? "bg-white border-emerald-200" : "bg-white border-red-200"}`}
    >
      {type === "success" ? (
        <CheckCircle2 className="text-emerald-500 shrink-0" size={22} />
      ) : (
        <XCircle className="text-red-500 shrink-0" size={22} />
      )}
      <p className="text-sm font-medium text-stone-700 flex-1">{message}</p>
      <button
        onClick={() => {
          setVisible(false);
          setTimeout(onClose, 300);
        }}
        className="text-stone-400 hover:text-stone-600 transition-colors"
      >
        <X size={16} />
      </button>
    </div>
  );
};

// Hook untuk pakai toast dengan mudah
import { useCallback } from "react";

export const useToast = () => {
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
  } | null>(null);

  const showToast = useCallback(
    (message: string, type: ToastType = "success") => {
      setToast({ message, type });
    },
    [],
  );

  const ToastComponent = toast ? (
    <Toast
      message={toast.message}
      type={toast.type}
      onClose={() => setToast(null)}
    />
  ) : null;

  return { showToast, ToastComponent };
};

export default Toast;
