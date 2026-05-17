import React, { useEffect } from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const icons = {
        success: <CheckCircle className="text-green-500" size={18} />,
        error: <XCircle className="text-red-500" size={18} />,
        info: <Info className="text-blue-500" size={18} />,
    };

    const styles = {
        success: 'bg-green-50 border-green-100 text-green-800',
        error: 'bg-red-50 border-red-100 text-red-800',
        info: 'bg-blue-50 border-blue-100 text-blue-800',
    };

    return (
        <div className={`fixed bottom-8 right-8 z-[100] flex items-center gap-4 px-6 py-4 rounded-[20px] border shadow-2xl animate-in slide-in-from-right-full slide-in-from-bottom-4 duration-500 ${styles[type]}`}>
            <div className="flex items-center gap-3">
                {icons[type]}
                <span className="text-[11px] font-black uppercase tracking-widest">{message}</span>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-black/5 rounded-full transition-colors ml-4">
                <X size={14} className="opacity-50" />
            </button>
        </div>
    );
};

export default Toast;
