import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';

const PREVIEW_GAMES = [
    {
        id: 'cyberpunk',
        title: 'Cyberpunk 2077',
        genre: 'RPG · PC',
        metacritic: 86,
        lowestEver: 23.99,
        specSummary: '12 GB RAM · GTX 1060 6GB',
        deals: [
            { store: 'GOG', discount: 55, price: 26.99, retail: 59.99, best: true },
            { store: 'Steam', discount: 50, price: 29.99, retail: 59.99, best: false },
            { store: 'Epic Games', discount: 50, price: 29.99, retail: 59.99, best: false },
            { store: 'Humble Store', discount: 45, price: 32.99, retail: 59.99, best: false },
        ],
    },
    {
        id: 'elden-ring',
        title: 'Elden Ring',
        genre: 'Action RPG · PC',
        metacritic: 94,
        lowestEver: 35.99,
        specSummary: '12 GB RAM · GTX 1060 3GB',
        deals: [
            { store: 'Humble Store', discount: 40, price: 35.99, retail: 59.99, best: true },
            { store: 'Steam', discount: 35, price: 38.99, retail: 59.99, best: false },
            { store: 'Fanatical', discount: 30, price: 41.99, retail: 59.99, best: false },
            { store: 'GreenManGaming', discount: 25, price: 44.99, retail: 59.99, best: false },
        ],
    },
];

const DATA_SOURCES = [
    {
        area: 'Storefront pricing',
        source: 'CheapShark',
        detail: 'Search titles, filter by maximum price or Metacritic score, and compare live storefront listings against all-time lows.',
    },
    {
        area: 'Active giveaways',
        source: 'GamerPower',
        detail: 'Track limited-time free-to-keep PC games across Epic Games, Steam, GOG, and Indiegala from a dedicated feed.',
    },
    {
        area: 'Hardware specs',
        source: 'RAWG',
        detail: 'Inspect minimum and recommended PC system requirements directly inside each deal breakdown before purchasing.',
    },
    {
        area: 'Wishlist and status',
        source: 'CrackWatcher & MongoDB',
        detail: 'Save titles to a personal list, check current crack status, and persist preferred language and currency.',
    },
];

function BrandMark() {
    return (
        <svg
            className="h-[18px] w-[18px] shrink-0 text-[#eef0f5]"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M3.5 5.5A2 2 0 0 1 5.5 3.5h5.172a2 2 0 0 1 1.414.586l4.328 4.328a2 2 0 0 1 0 2.828l-5.172 5.172a2 2 0 0 1-2.828 0L4.086 12.086A2 2 0 0 1 3.5 10.672V5.5Z"
                stroke="currentColor"
                strokeWidth="1.5"
            />
            <circle cx="7.5" cy="7.5" r="1.25" fill="#3b82f6" />
        </svg>
    );
}

function IconSearch() {
    return (
        <svg className="h-4 w-4 shrink-0 text-[#7a8296]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
    );
}

function IconChart() {
    return (
        <svg className="h-4 w-4 shrink-0 text-[#7a8296]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M4 19h16M6 15l4-4 3 3 5-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function IconGift() {
    return (
        <svg className="h-4 w-4 shrink-0 text-[#7a8296]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <rect x="3" y="8" width="18" height="4" rx="1" />
            <path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7M12 8v12M12 8c-1.5-3-5-3-5-1s2.5 1 5 1Zm0 0c1.5-3 5-3 5-1s-2.5 1-5 1Z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function IconCpu() {
    return (
        <svg className="h-4 w-4 shrink-0 text-[#7a8296]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <rect x="7" y="7" width="10" height="10" rx="1.5" />
            <path d="M9 4v3m6-3v3M9 17v3m6-3v3M4 9h3m-3 6h3m10-6h3m-3 6h3" strokeLinecap="round" />
        </svg>
    );
}

function IconBookmark() {
    return (
        <svg className="h-4 w-4 shrink-0 text-[#7a8296]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M6 4h12v16l-6-4-6 4V4Z" strokeLinejoin="round" />
        </svg>
    );
}

function IconShield() {
    return (
        <svg className="h-4 w-4 shrink-0 text-[#7a8296]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" strokeLinejoin="round" />
        </svg>
    );
}

function IconSliders() {
    return (
        <svg className="h-4 w-4 shrink-0 text-[#7a8296]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M4 7h10m4 0h2M4 17h4m4 0h8M14 5v4M8 15v4" strokeLinecap="round" />
        </svg>
    );
}

function IconMessage() {
    return (
        <svg className="h-4 w-4 shrink-0 text-[#7a8296]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M4 5h16v11H8l-4 4V5Z" strokeLinejoin="round" />
        </svg>
    );
}

function IconArrowRight() {
    return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M5 12h14m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function IconMenu({ open }) {
    return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            {open ? (
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
        </svg>
    );
}

function PriceSpreadChart({ deals, lowestEver }) {
    const prices = deals.map((d) => d.price);
    const minVal = Math.min(lowestEver, ...prices) * 0.85;
    const maxVal = Math.max(...prices) * 1.12;
    const span = maxVal - minVal || 1;

    const width = 460;
    const height = 104;
    const padX = 24;
    const padY = 16;
    const innerW = width - padX * 2;
    const innerH = height - padY * 2;

    const toY = (val) => padY + ((maxVal - val) / span) * innerH;
    const points = deals.map((deal, idx) => {
        const x = padX + (idx / Math.max(deals.length - 1, 1)) * innerW;
        const y = toY(deal.price);
        return { x, y, deal };
    });

    const linePath = points
        .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
        .join(' ');

    const lowestY = toY(lowestEver);

    return (
        <div className="rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.08] p-4">
            <div className="flex items-center justify-between text-xs mb-3">
                <span className="text-[#a3a9b8]">Store spread vs historical low</span>
                <span className="font-mono tabular-nums text-[#4cc38a]">
                    All-time low ${lowestEver.toFixed(2)}
                </span>
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-24 overflow-visible" role="img" aria-label="Store price comparison against historical low">
                <line
                    x1={padX}
                    y1={padY}
                    x2={width - padX}
                    y2={padY}
                    stroke="#eef0f5"
                    strokeOpacity="0.06"
                    strokeDasharray="3 3"
                />
                <line
                    x1={padX}
                    y1={padY + innerH * 0.5}
                    x2={width - padX}
                    y2={padY + innerH * 0.5}
                    stroke="#eef0f5"
                    strokeOpacity="0.06"
                    strokeDasharray="3 3"
                />
                <line
                    x1={padX}
                    y1={lowestY}
                    x2={width - padX}
                    y2={lowestY}
                    stroke="#4cc38a"
                    strokeOpacity="0.7"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                />
                <path
                    d={linePath}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                {points.map((p) => (
                    <g key={p.deal.store}>
                        <circle
                            cx={p.x}
                            cy={p.y}
                            r={p.deal.best ? 4.5 : 3.5}
                            fill={p.deal.best ? '#4cc38a' : '#3b82f6'}
                            stroke="#07080d"
                            strokeWidth="2"
                        />
                    </g>
                ))}
            </svg>

            <div className="mt-2 grid grid-cols-4 gap-2 text-[11px] font-mono tabular-nums text-[#7a8296]">
                {deals.map((d) => (
                    <div key={d.store} className="truncate text-center">
                        {d.store}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function Welcome({ auth }) {
    const user = auth?.user ?? null;
    const [selectedPreviewId, setSelectedPreviewId] = useState(PREVIEW_GAMES[0].id);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const activeGame = PREVIEW_GAMES.find((g) => g.id === selectedPreviewId) || PREVIEW_GAMES[0];

    return (
        <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5] font-sans antialiased selection:bg-[#3b82f6]/30 selection:text-[#eef0f5]">
            <Head title="Game Deal Finder" />

            {/* Quiet Top Navigation */}
            <header className="border-b border-[#eef0f5]/[0.08] bg-[#0b0d14]">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
                    <Link
                        href="/"
                        className="flex items-center gap-2.5 text-[16px] font-medium tracking-[-0.01em] text-[#eef0f5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] rounded-md"
                    >
                        <BrandMark />
                        <span>Game Deal Finder</span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-6 text-[14px]">
                        <Link
                            href="/deals"
                            className="text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
                        >
                            Deals
                        </Link>
                        <Link
                            href="/freebies"
                            className="text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
                        >
                            Freebies
                        </Link>

                        <span className="h-4 w-px bg-[#eef0f5]/[0.08]" aria-hidden="true" />

                        {user ? (
                            <>
                                <Link
                                    href="/profile"
                                    className="text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
                                >
                                    Wishlist
                                </Link>
                                <Link
                                    href="/deals"
                                    className="inline-flex h-9 items-center rounded-lg bg-[#eef0f5] px-4 text-[14px] font-medium text-[#0b0d14] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] hover:bg-white transition-colors duration-150 active:scale-[0.98]"
                                >
                                    Open deals
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href="/register"
                                    className="inline-flex h-9 items-center rounded-lg bg-[#1a1e28] border border-[#eef0f5]/[0.1] px-4 text-[14px] font-medium text-[#eef0f5] hover:bg-[#232836] transition-colors duration-150 active:scale-[0.98]"
                                >
                                    Create account
                                </Link>
                            </>
                        )}
                    </nav>

                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                        className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#11141c] border border-[#eef0f5]/[0.08] text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileMenuOpen}
                    >
                        <IconMenu open={mobileMenuOpen} />
                    </button>
                </div>

                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-[#eef0f5]/[0.08] bg-[#07080d] px-6 py-4 space-y-2 text-[14px]">
                        <Link href="/deals" className="block py-2 text-[#eef0f5]">
                            Deals
                        </Link>
                        <Link href="/freebies" className="block py-2 text-[#a3a9b8]">
                            Freebies
                        </Link>
                        {user ? (
                            <Link href="/profile" className="block py-2 text-[#a3a9b8]">
                                Wishlist
                            </Link>
                        ) : (
                            <>
                                <Link href="/login" className="block py-2 text-[#a3a9b8]">
                                    Log in
                                </Link>
                                <Link href="/register" className="block py-2 text-[#eef0f5] font-medium">
                                    Create account
                                </Link>
                            </>
                        )}
                    </div>
                )}
            </header>

            <main>
                {/* Asymmetric Split Hero */}
                <section className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-20 lg:pb-24">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
                        {/* Left Column: Product Purpose & Two-Path Entry */}
                        <div className="lg:col-span-5 space-y-6">
                            <h1 className="text-[36px] sm:text-[44px] lg:text-[52px] font-medium leading-[1.06] tracking-[-0.025em] text-[#eef0f5]">
                                Compare PC game prices against their historical lows
                            </h1>

                            <p className="max-w-lg text-[16px] leading-[1.6] text-[#a3a9b8]">
                                Check live discounts across Steam, GOG, Epic Games, and Humble Store, browse active free giveaways, and verify PC hardware requirements. Start browsing immediately without an account, or sign in to keep a synced wishlist.
                            </p>

                            <div className="flex flex-wrap items-center gap-3 pt-2">
                                <Link
                                    href="/deals"
                                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#eef0f5] px-5 text-[14px] font-medium text-[#0b0d14] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] hover:bg-white transition-colors duration-150 active:scale-[0.98]"
                                >
                                    <span>{user ? 'Open deals' : 'Browse deals as guest'}</span>
                                    <IconArrowRight />
                                </Link>

                                {user ? (
                                    <Link
                                        href="/profile"
                                        className="inline-flex h-11 items-center rounded-lg bg-[#1a1e28] border border-[#eef0f5]/[0.1] px-5 text-[14px] font-medium text-[#eef0f5] hover:bg-[#232836] transition-colors duration-150 active:scale-[0.98]"
                                    >
                                        My wishlist
                                    </Link>
                                ) : (
                                    <Link
                                        href="/login"
                                        className="inline-flex h-11 items-center rounded-lg bg-[#1a1e28] border border-[#eef0f5]/[0.1] px-5 text-[14px] font-medium text-[#eef0f5] hover:bg-[#232836] transition-colors duration-150 active:scale-[0.98]"
                                    >
                                        Sign in
                                    </Link>
                                )}
                            </div>

                            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#7a8296]">
                                <span>No sign-up required to search deals or freebies</span>
                                <span className="font-mono text-[#a3a9b8]">EN / ES</span>
                            </div>
                        </div>

                        {/* Right Column: Interactive Storefront Price Ledger Preview */}
                        <div className="lg:col-span-7">
                            <div className="rounded-2xl bg-[#11141c] border border-[#eef0f5]/[0.08] p-4 sm:p-6 space-y-4">
                                {/* Preview Switcher Bar */}
                                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eef0f5]/[0.08] pb-4">
                                    <div>
                                        <div className="text-[16px] font-medium text-[#eef0f5]">
                                            {activeGame.title}
                                        </div>
                                        <div className="mt-0.5 text-[12px] text-[#7a8296] flex items-center gap-3">
                                            <span>{activeGame.genre}</span>
                                            <span>·</span>
                                            <span className="font-mono tabular-nums">
                                                Metacritic {activeGame.metacritic}
                                            </span>
                                            <span>·</span>
                                            <span className="hidden sm:inline">{activeGame.specSummary}</span>
                                        </div>
                                    </div>

                                    <div className="inline-flex rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.08] p-1">
                                        {PREVIEW_GAMES.map((game) => {
                                            const active = game.id === activeGame.id;
                                            return (
                                                <button
                                                    key={game.id}
                                                    type="button"
                                                    onClick={() => setSelectedPreviewId(game.id)}
                                                    className={`px-3 py-1 rounded text-[12px] font-medium transition-colors duration-150 ${
                                                        active
                                                            ? 'bg-[#1a1e28] text-[#eef0f5] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                                                            : 'text-[#7a8296] hover:text-[#a3a9b8]'
                                                    }`}
                                                >
                                                    {game.title}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Store Comparison Table */}
                                <div className="rounded-xl bg-[#07080d] border border-[#eef0f5]/[0.08] overflow-hidden">
                                    <div className="grid grid-cols-12 px-4 py-2.5 text-[12px] text-[#7a8296] border-b border-[#eef0f5]/[0.08]">
                                        <div className="col-span-5">Storefront</div>
                                        <div className="col-span-3 text-right">Savings</div>
                                        <div className="col-span-4 text-right">Current price</div>
                                    </div>

                                    <div className="divide-y divide-[#eef0f5]/[0.06]">
                                        {activeGame.deals.map((deal) => (
                                            <div
                                                key={deal.store}
                                                className={`grid grid-cols-12 items-center px-4 h-12 text-[14px] ${
                                                    deal.best
                                                        ? 'bg-[#1a1e28]/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
                                                        : ''
                                                }`}
                                            >
                                                <div className="col-span-5 flex items-center gap-2.5 min-w-0">
                                                    <span
                                                        className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                                                            deal.best ? 'bg-[#4cc38a]' : 'bg-[#7a8296]/50'
                                                        }`}
                                                        aria-hidden="true"
                                                    />
                                                    <span className="truncate font-medium text-[#eef0f5]">
                                                        {deal.store}
                                                    </span>
                                                    {deal.best && (
                                                        <span className="hidden sm:inline text-[11px] text-[#4cc38a] font-mono">
                                                            Lowest active
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="col-span-3 text-right font-mono tabular-nums text-[13px] text-[#4cc38a]">
                                                    -{deal.discount}%
                                                </div>

                                                <div className="col-span-4 text-right font-mono tabular-nums flex items-baseline justify-end gap-2">
                                                    <span className="text-[12px] text-[#7a8296] line-through">
                                                        ${deal.retail.toFixed(2)}
                                                    </span>
                                                    <span className="text-[14px] font-medium text-[#eef0f5]">
                                                        ${deal.price.toFixed(2)}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Price Spread Chart Moment */}
                                <PriceSpreadChart deals={activeGame.deals} lowestEver={activeGame.lowestEver} />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Guest Access vs Account Access */}
                <section className="border-t border-[#eef0f5]/[0.08] bg-[#07080d]/50">
                    <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
                        <div className="max-w-2xl mb-10">
                            <h2 className="text-[28px] sm:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#eef0f5]">
                                Choose how you want to enter
                            </h2>
                            <p className="mt-3 text-[15px] leading-[1.6] text-[#a3a9b8]">
                                Every price lookup, giveaway feed, and hardware check is open to guests. Create an account only if you want your saved games and preferences stored across sessions.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                            {/* Guest Card */}
                            <div className="flex flex-col justify-between rounded-2xl bg-[#11141c] border border-[#eef0f5]/[0.08] p-6 sm:p-8">
                                <div>
                                    <div className="flex items-center justify-between gap-4 border-b border-[#eef0f5]/[0.08] pb-4">
                                        <h3 className="text-[18px] font-medium text-[#eef0f5]">
                                            Enter without an account
                                        </h3>
                                        <span className="font-mono text-[12px] text-[#7a8296]">
                                            Guest mode
                                        </span>
                                    </div>

                                    <ul className="mt-6 space-y-4 text-[14px] text-[#a3a9b8]">
                                        <li className="flex items-center gap-3">
                                            <IconSearch />
                                            <span>Search games and filter by price cap, Metacritic score, or sale status</span>
                                        </li>
                                        <li className="flex items-center gap-3">
                                            <IconChart />
                                            <span>Compare store prices against each game's recorded historical low</span>
                                        </li>
                                        <li className="flex items-center gap-3">
                                            <IconGift />
                                            <span>Browse active free-to-keep giveaways across PC platforms</span>
                                        </li>
                                        <li className="flex items-center gap-3">
                                            <IconCpu />
                                            <span>Inspect PC minimum and recommended system requirements</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="mt-8 pt-6 border-t border-[#eef0f5]/[0.08] flex flex-wrap items-center gap-4">
                                    <Link
                                        href="/deals"
                                        className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#eef0f5] px-4 text-[14px] font-medium text-[#0b0d14] hover:bg-white transition-colors duration-150 active:scale-[0.98]"
                                    >
                                        <span>Browse deals</span>
                                        <IconArrowRight />
                                    </Link>
                                    <Link
                                        href="/freebies"
                                        className="text-[14px] text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
                                    >
                                        View giveaways
                                    </Link>
                                </div>
                            </div>

                            {/* Account Card */}
                            <div className="flex flex-col justify-between rounded-2xl bg-[#11141c] border border-[#eef0f5]/[0.08] p-6 sm:p-8">
                                <div>
                                    <div className="flex items-center justify-between gap-4 border-b border-[#eef0f5]/[0.08] pb-4">
                                        <h3 className="text-[18px] font-medium text-[#eef0f5]">
                                            {user ? `Signed in as ${user.name}` : 'Enter with an account'}
                                        </h3>
                                        <span className="font-mono text-[12px] text-[#3b82f6]">
                                            Optional
                                        </span>
                                    </div>

                                    <ul className="mt-6 space-y-4 text-[14px] text-[#a3a9b8]">
                                        <li className="flex items-center gap-3">
                                            <IconBookmark />
                                            <span>Save games to a personal wishlist stored in your profile</span>
                                        </li>
                                        <li className="flex items-center gap-3">
                                            <IconShield />
                                            <span>Track crack status for wishlisted PC titles from one view</span>
                                        </li>
                                        <li className="flex items-center gap-3">
                                            <IconSliders />
                                            <span>Persist preferred display currency and English or Spanish UI</span>
                                        </li>
                                        <li className="flex items-center gap-3">
                                            <IconMessage />
                                            <span>Submit game ratings and community reviews</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="mt-8 pt-6 border-t border-[#eef0f5]/[0.08] flex flex-wrap items-center gap-4">
                                    {user ? (
                                        <>
                                            <Link
                                                href="/profile"
                                                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1a1e28] border border-[#eef0f5]/[0.1] px-4 text-[14px] font-medium text-[#eef0f5] hover:bg-[#232836] transition-colors duration-150 active:scale-[0.98]"
                                            >
                                                <span>Open my wishlist</span>
                                                <IconArrowRight />
                                            </Link>
                                            <Link
                                                href="/profile/edit"
                                                className="text-[14px] text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
                                            >
                                                Account settings
                                            </Link>
                                        </>
                                    ) : (
                                        <>
                                            <Link
                                                href="/register"
                                                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1a1e28] border border-[#eef0f5]/[0.1] px-4 text-[14px] font-medium text-[#eef0f5] hover:bg-[#232836] transition-colors duration-150 active:scale-[0.98]"
                                            >
                                                <span>Create free account</span>
                                                <IconArrowRight />
                                            </Link>
                                            <Link
                                                href="/login"
                                                className="text-[14px] text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
                                            >
                                                Log in
                                            </Link>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Data Sources Ledger */}
                <section className="border-t border-[#eef0f5]/[0.08]">
                    <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                            <div className="lg:col-span-4">
                                <h2 className="text-[24px] sm:text-[28px] font-medium leading-[1.2] tracking-[-0.02em] text-[#eef0f5]">
                                    Four feeds in one interface
                                </h2>
                                <p className="mt-3 text-[14px] leading-[1.6] text-[#a3a9b8]">
                                    Instead of checking separate tabs for storefront discounts, giveaways, specs, and status, Game Deal Finder queries them through one proxy layer.
                                </p>
                            </div>

                            <div className="lg:col-span-8 divide-y divide-[#eef0f5]/[0.08] border-y border-[#eef0f5]/[0.08]">
                                {DATA_SOURCES.map((item) => (
                                    <div
                                        key={item.area}
                                        className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                                    >
                                        <div className="sm:col-span-4 text-[14px] font-medium text-[#eef0f5]">
                                            {item.area}
                                        </div>
                                        <div className="sm:col-span-3 font-mono text-[12px] text-[#7a8296]">
                                            {item.source}
                                        </div>
                                        <div className="sm:col-span-5 text-[14px] leading-[1.55] text-[#a3a9b8]">
                                            {item.detail}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Quiet Footer */}
            <footer className="border-t border-[#eef0f5]/[0.08] bg-[#07080d]">
                <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between text-[13px] text-[#7a8296]">
                    <div className="flex items-center gap-3">
                        <BrandMark />
                        <span>Game Deal Finder · CheapShark, GamerPower, RAWG, CrackWatcher</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-6">
                        <Link href="/deals" className="hover:text-[#eef0f5] transition-colors duration-150">
                            Deals
                        </Link>
                        <Link href="/freebies" className="hover:text-[#eef0f5] transition-colors duration-150">
                            Freebies
                        </Link>
                        {user ? (
                            <Link href="/profile" className="hover:text-[#eef0f5] transition-colors duration-150">
                                Wishlist
                            </Link>
                        ) : (
                            <>
                                <Link href="/login" className="hover:text-[#eef0f5] transition-colors duration-150">
                                    Log in
                                </Link>
                                <Link href="/register" className="hover:text-[#eef0f5] transition-colors duration-150">
                                    Create account
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </footer>
        </div>
    );
}
