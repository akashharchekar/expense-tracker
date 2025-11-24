import React, { useState, useEffect } from 'react';

const DateTimeHeader = () => {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatDateTime = (date) => {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        return `${day}-${month}-${year} | ${hours}:${minutes}:${seconds}`;
    };

    return (
        <div className="bg-[#0a0a0a] border-b border-[#1a1a1a] px-4 py-2.5">
            <p className="text-zinc-500 text-sm font-mono text-right tracking-wide">
                {formatDateTime(currentTime)}
            </p>
        </div>
    );
};

export default DateTimeHeader;
