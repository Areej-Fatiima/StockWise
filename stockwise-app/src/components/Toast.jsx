/**
 * Toast notification component
 * Displays success/info messages with smooth animation
 */
export function Toast({ toast }) {
  if (!toast) return null;

  const bgColor = toast.type === 'success' 
    ? 'bg-emerald-500' 
    : toast.type === 'error' 
    ? 'bg-red-500' 
    : 'bg-blue-500';

  return (
    <div 
      className={`fixed bottom-6 right-6 z-50 px-6 py-3 rounded-xl text-white font-medium shadow-lg transition-all duration-300 ${bgColor}`}
      role="alert"
    >
      {toast.message}
    </div>
  );
}
