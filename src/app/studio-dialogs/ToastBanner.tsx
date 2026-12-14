'use client';

interface ToastBannerProps {
  message: string | null;
}

export default function ToastBanner({ message }: ToastBannerProps) {
  if (!message) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xl">
      {message}
    </div>
  );
}