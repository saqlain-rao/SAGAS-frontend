import React from 'react';
import toast, { Toast as ToastType } from 'react-hot-toast';
import { cn } from '../../lib/utils';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';

interface ToastProps {
  t: ToastType;
}

const Toast: React.FC<ToastProps> = ({ t }) => {
  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-500" />,
    error: <AlertCircle className="w-5 h-5 text-red-500" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />,
  };

  const icon = icons[t.type as keyof typeof icons] || icons.info;

  return (
    <div
      className={cn(
        'flex items-center gap-3 p-4 bg-white rounded-xl shadow-2xl border border-slate-200 min-w-[300px] animate-in slide-in-from-right',
        t.visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'
      )}
    >
      {icon}
      <div className="flex-1">
        <p className="text-sm text-slate-600">{String(t.message)}</p>
      </div>
      <button
        onClick={() => toast.dismiss(t.id)}
        className="p-1 rounded-lg hover:bg-slate-100 transition-colors"
      >
        <X className="w-4 h-4 text-slate-400" />
      </button>
    </div>
  );
};

export { Toast };
export default Toast;