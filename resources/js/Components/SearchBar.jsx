import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-md flex items-center gap-2">
            <div className="relative flex-1">
                <svg
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7a8296]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" strokeLinecap="round" />
                </svg>
                <input
                    type="text"
                    placeholder="Search games"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="h-10 w-full rounded-lg border border-[#eef0f5]/[0.1] bg-[#07080d] pl-9 pr-3 text-[14px] text-[#eef0f5] placeholder-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-1 focus:ring-[#3b82f6]"
                />
            </div>
            <button
                type="submit"
                className="inline-flex h-10 items-center rounded-lg bg-[#eef0f5] px-4 text-[14px] font-medium text-[#0b0d14] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] hover:bg-white transition-colors duration-150 active:scale-[0.98]"
            >
                Search
            </button>
        </form>
    );
};

export default SearchBar;
