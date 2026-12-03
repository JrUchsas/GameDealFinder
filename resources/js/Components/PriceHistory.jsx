import React from 'react';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const PriceHistory = ({ cheapestEver, currentDeals }) => {
    const lowestValue = parseFloat(cheapestEver?.price || 0);
    const data = currentDeals
        .map((deal, index) => ({
            name: `Store ${index + 1}`,
            price: parseFloat(deal.price),
            retail: parseFloat(deal.retailPrice),
            lowest: lowestValue,
        }))
        .sort((a, b) => a.price - b.price);

    return (
        <div className="rounded-xl border border-[#eef0f5]/[0.08] bg-[#07080d] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2.5">
                    <svg
                        className="h-4 w-4 text-[#7a8296]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        aria-hidden="true"
                    >
                        <path d="M4 19h16M6 15l4-4 3 3 5-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <h3 className="text-[16px] font-medium text-[#eef0f5]">
                        Price spread vs historical low
                    </h3>
                </div>

                <div className="flex items-center gap-6 text-[12px] font-mono tabular-nums">
                    <div className="flex items-center gap-2 text-[#a3a9b8]">
                        <span className="h-2 w-2 rounded-full bg-[#3b82f6]" aria-hidden="true" />
                        <span>Current offers</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#4cc38a]">
                        <span className="h-0.5 w-3 bg-[#4cc38a]" aria-hidden="true" />
                        <span>All-time low ${lowestValue.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.22} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(238,240,245,0.06)" vertical={false} />
                        <XAxis dataKey="name" hide />
                        <YAxis
                            stroke="#7a8296"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `$${value}`}
                            domain={['auto', 'auto']}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#11141c',
                                border: '1px solid rgba(238,240,245,0.12)',
                                borderRadius: '8px',
                                fontSize: '12px',
                            }}
                            itemStyle={{ color: '#eef0f5' }}
                            labelStyle={{ color: '#7a8296' }}
                            formatter={(value) => [`$${parseFloat(value).toFixed(2)}`, '']}
                        />
                        <Area
                            type="monotone"
                            dataKey="price"
                            stroke="#3b82f6"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorPrice)"
                            name="Current offer"
                        />
                        <Line
                            type="monotone"
                            dataKey="lowest"
                            stroke="#4cc38a"
                            strokeWidth={1.5}
                            strokeDasharray="4 4"
                            name="Historical low"
                            dot={false}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default PriceHistory;
