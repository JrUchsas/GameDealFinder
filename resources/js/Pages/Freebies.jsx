import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Head } from '@inertiajs/react';

function Freebies() {
    const [freebies, setFreebies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchFreebies = async () => {
            try {
                const response = await axios.get('/api/freebies');
                setFreebies(response.data);
            } catch (err) {
                setError('Failed to fetch freebies. Please try again later.');
            } finally {
                setLoading(false);
            }
        };
        fetchFreebies();
    }, []);

    return (
        <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5] font-sans antialiased flex flex-col">
            <Head title="Freebies" />
            <Navbar />

            <main className="flex-grow mx-auto w-full max-w-7xl px-6 py-8">
                <div className="mb-8 flex flex-col gap-2 border-b border-[#eef0f5]/[0.08] pb-8 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h1 className="text-[28px] sm:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#eef0f5]">
                            Active giveaways
                        </h1>
                        <p className="mt-1.5 text-[14px] text-[#a3a9b8]">
                            Live free-to-keep PC games and promotions tracked via GamerPower
                        </p>
                    </div>

                    {!loading && freebies.length > 0 && (
                        <span className="font-mono tabular-nums text-[12px] text-[#7a8296]">
                            {freebies.length} active
                        </span>
                    )}
                </div>

                {loading && (
                    <div className="flex flex-col items-center justify-center py-20 rounded-2xl border border-[#eef0f5]/[0.08] bg-[#11141c]">
                        <div className="animate-spin rounded-full h-8 w-8 border-2 border-[#1a1e28] border-t-[#3b82f6] mb-4" />
                        <p className="text-[14px] text-[#a3a9b8]">Loading giveaways</p>
                    </div>
                )}

                {error && (
                    <div className="rounded-lg border border-[#e5484d]/30 bg-[#e5484d]/10 px-4 py-3 text-[14px] text-[#fca5a5] mb-8">
                        {error}
                    </div>
                )}

                {!loading && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {freebies.map((item) => (
                            <article
                                key={item.id}
                                className="rounded-2xl border border-[#eef0f5]/[0.08] bg-[#11141c] overflow-hidden flex flex-col hover:border-[#eef0f5]/20 transition-colors duration-150"
                            >
                                <div className="w-full h-44 bg-[#07080d] border-b border-[#eef0f5]/[0.08] overflow-hidden">
                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                </div>

                                <div className="p-6 flex-grow flex flex-col">
                                    <div className="flex items-center justify-between gap-3 text-[12px] mb-2">
                                        <span className="font-mono text-[#7a8296] truncate">
                                            {item.platforms}
                                        </span>
                                        <span className="font-mono text-[#a3a9b8] shrink-0">
                                            {item.type}
                                        </span>
                                    </div>

                                    <h3 className="text-[17px] font-medium leading-[1.35] text-[#eef0f5] line-clamp-1 mb-2">
                                        {item.title}
                                    </h3>

                                    <p className="text-[13px] leading-[1.55] text-[#a3a9b8] mb-6 line-clamp-2 flex-grow">
                                        {item.description}
                                    </p>

                                    <div className="pt-4 border-t border-[#eef0f5]/[0.06] flex items-center justify-between gap-4">
                                        <span className="font-mono tabular-nums text-[14px] font-medium text-[#4cc38a]">
                                            {item.worth === 'N/A' ? 'Free' : item.worth}
                                        </span>

                                        <a
                                            href={item.open_giveaway_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex h-9 items-center rounded-lg bg-[#eef0f5] px-4 text-[13px] font-medium text-[#0b0d14] hover:bg-white transition-colors duration-150 active:scale-[0.98]"
                                        >
                                            Claim giveaway
                                        </a>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}

export default Freebies;
