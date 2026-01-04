import { forwardRef } from 'react';

const Input = forwardRef(({ label, error, icon: Icon, className = '', ...props }, ref) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-[#A3A3A3] mb-1.5 ml-1">
                    {label}
                </label>
            )}
            <div className="relative group">
                {Icon && (
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#737373] group-focus-within:text-white transition-colors">
                        <Icon size={18} />
                    </div>
                )}
                <input
                    ref={ref}
                    className={`
                        w-full bg-[#202020] border border-[#2C2C2C] text-white rounded-lg
                        focus:outline-none focus:border-[#404040] focus:ring-1 focus:ring-[#404040]
                        placeholder-[#505050] transition-all duration-200
                        ${Icon ? 'pl-10' : 'pl-4'} pr-4 py-2.5
                        ${error ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20' : ''}
                        ${className}
                    `}
                    {...props}
                />
            </div>
            {error && (
                <p className="mt-1 text-xs text-red-400 ml-1 font-medium animate-in slide-in-from-top-1 fade-in">
                    {error}
                </p>
            )}
        </div>
    );
});

Input.displayName = 'Input';

export default Input;
