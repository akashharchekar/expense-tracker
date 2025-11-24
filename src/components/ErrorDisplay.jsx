import React from 'react';

const ErrorDisplay = ({ 
    type = 'error', // 'error' or 'system'
    title = 'Something went wrong',
    message = 'Please try again later',
    onRetry,
    className = ''
}) => {
    const iconSrc = type === 'system' ? '/src/assets/system error.svg' : '/src/assets/Error.svg';

    return (
        <div className={`flex flex-col items-center justify-center p-8 text-center ${className}`}>
            {/* Error Icon */}
            <div className="w-32 h-32 mb-6">
                <img src={iconSrc} alt="Error" className="w-full h-full object-contain" />
            </div>

            {/* Error Title */}
            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">
                {title}
            </h3>

            {/* Error Message */}
            <p className="text-sm text-zinc-500 font-mono uppercase tracking-widest mb-6 max-w-xs">
                {message}
            </p>

            {/* Retry Button */}
            {onRetry && (
                <button
                    onClick={onRetry}
                    className="px-6 py-3 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-zinc-200 transition-colors"
                >
                    Try Again
                </button>
            )}
        </div>
    );
};

export default ErrorDisplay;
