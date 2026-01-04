import { X, AlertTriangle } from 'lucide-react';

export default function AlertModal({ isOpen, onClose, onConfirm, title, message, confirmText = 'Confirm', type = 'danger' }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative w-full max-w-md bg-[#191919] border border-[#2C2C2C] rounded-2xl shadow-2xl p-6 animate-in zoom-in-95 duration-200 scale-100">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-[#737373] hover:text-white transition-colors"
                >
                    <X size={20} />
                </button>

                <div className="flex gap-4">
                    <div className={`
                        w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0
                        ${type === 'danger' ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'}
                    `}>
                        <AlertTriangle size={24} />
                    </div>

                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                        <p className="text-[#9B9B9B] text-sm leading-relaxed mb-6">
                            {message}
                        </p>

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={onClose}
                                className="px-4 py-2 rounded-lg text-sm font-medium text-white hover:bg-[#2C2C2C] transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    onConfirm();
                                    onClose();
                                }}
                                className={`
                                    px-4 py-2 rounded-lg text-sm font-bold text-white transition-colors shadow-lg
                                    ${type === 'danger'
                                        ? 'bg-red-600 hover:bg-red-700 shadow-red-900/20'
                                        : 'bg-blue-600 hover:bg-blue-700 shadow-blue-900/20'}
                                `}
                            >
                                {confirmText}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
