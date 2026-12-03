import React from 'react';

const FilterSidebar = ({ filters, setFilters, onApply }) => {
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFilters((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    return (
        <aside className="rounded-2xl border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 w-full lg:w-72 h-fit space-y-6">
            <div className="flex items-center gap-2.5 border-b border-[#eef0f5]/[0.08] pb-4">
                <svg
                    className="h-4 w-4 text-[#7a8296]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                >
                    <path d="M4 6h16M7 12h10M10 18h4" strokeLinecap="round" />
                </svg>
                <h3 className="text-[16px] font-medium text-[#eef0f5]">
                    Filters
                </h3>
            </div>

            <div>
                <label className="block text-[13px] text-[#a3a9b8] mb-2">
                    Sort by
                </label>
                <select
                    name="sortBy"
                    value={filters.sortBy}
                    onChange={handleChange}
                    className="h-10 w-full rounded-lg border border-[#eef0f5]/[0.1] bg-[#07080d] px-3 text-[14px] text-[#eef0f5] focus:border-[#3b82f6] focus:outline-none focus:ring-1 focus:ring-[#3b82f6]"
                >
                    <option value="Deal Rating">Deal Rating</option>
                    <option value="Title">Title</option>
                    <option value="Savings">Savings</option>
                    <option value="Price">Price</option>
                    <option value="Metacritic">Metacritic</option>
                    <option value="Reviews">Reviews</option>
                </select>
            </div>

            <div>
                <div className="flex items-center justify-between text-[13px] mb-2">
                    <label className="text-[#a3a9b8]">Max price</label>
                    <span className="font-mono tabular-nums text-[#eef0f5]">
                        ${filters.upperPrice}
                    </span>
                </div>
                <input
                    type="range"
                    name="upperPrice"
                    min="0"
                    max="50"
                    value={filters.upperPrice}
                    onChange={handleChange}
                    className="w-full h-1.5 bg-[#1a1e28] rounded-lg appearance-none cursor-pointer accent-[#3b82f6]"
                />
            </div>

            <div>
                <div className="flex items-center justify-between text-[13px] mb-2">
                    <label className="text-[#a3a9b8]">Min Metacritic</label>
                    <span className="font-mono tabular-nums text-[#eef0f5]">
                        {filters.metacritic}
                    </span>
                </div>
                <input
                    type="range"
                    name="metacritic"
                    min="0"
                    max="100"
                    step="10"
                    value={filters.metacritic}
                    onChange={handleChange}
                    className="w-full h-1.5 bg-[#1a1e28] rounded-lg appearance-none cursor-pointer accent-[#3b82f6]"
                />
            </div>

            <div className="flex items-center gap-3 pt-1">
                <input
                    type="checkbox"
                    name="onSale"
                    id="onSale"
                    checked={filters.onSale}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-[#eef0f5]/[0.2] bg-[#07080d] text-[#3b82f6] focus:ring-[#3b82f6] focus:ring-offset-0"
                />
                <label htmlFor="onSale" className="text-[13px] text-[#a3a9b8] cursor-pointer">
                    On sale only
                </label>
            </div>

            <button
                type="button"
                onClick={onApply}
                className="w-full h-10 rounded-lg border border-[#eef0f5]/[0.1] bg-[#1a1e28] px-4 text-[14px] font-medium text-[#eef0f5] hover:bg-[#232836] transition-colors duration-150 active:scale-[0.98]"
            >
                Apply filters
            </button>
        </aside>
    );
};

export default FilterSidebar;
