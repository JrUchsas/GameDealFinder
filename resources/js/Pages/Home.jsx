import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import SearchBar from '../Components/SearchBar';
import GameList from '../Components/GameList';
import DealDetails from '../Components/DealDetails';
import FilterSidebar from '../Components/FilterSidebar';
import { Head } from '@inertiajs/react';

function Home() {
    const [games, setGames] = useState([]);
    const [selectedGame, setSelectedGame] = useState(null);
    const [activeNumericID, setActiveNumericID] = useState(null);
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [hasSearched, setHasSearched] = useState(false);
    const [resultsTitle, setResultsTitle] = useState('Trending deals');

    // Featured Deals Carousel State
    const [heroIndex, setHeroIndex] = useState(0);

    const [filters, setFilters] = useState({
        sortBy: 'Deal Rating',
        upperPrice: 50,
        metacritic: 0,
        onSale: false,
        title: '',
    });

    useEffect(() => {
        handleApplyFilters();
        fetchStores();
    }, []);

    const fetchStores = async () => {
        try {
            const response = await axios.get('/api/stores');
            setStores(response.data);
        } catch (err) {
            console.error('Error fetching stores:', err);
        }
    };

    const handleApplyFilters = async () => {
        setLoading(true);
        setError(null);
        setSelectedGame(null);
        setHasSearched(true);
        setResultsTitle('Filtered deals');

        try {
            const params = {
                sortBy: filters.sortBy,
                upperPrice: filters.upperPrice,
                metacritic: filters.metacritic,
                onSale: filters.onSale ? 1 : 0,
            };

            if (filters.title) {
                params.title = filters.title;
            }

            const response = await axios.get('/api/deals', { params });
            setGames(response.data);
        } catch (err) {
            setError('Failed to fetch deals. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (title) => {
        setLoading(true);
        setError(null);
        setSelectedGame(null);
        setHasSearched(true);
        setResultsTitle(`Results for "${title}"`);
        setFilters((prev) => ({ ...prev, title }));

        try {
            const response = await axios.get(`/api/games/search?title=${encodeURIComponent(title)}`);
            setGames(response.data);
        } catch (err) {
            setError('Failed to search games. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleSelectGame = async (gameID) => {
        setLoading(true);
        setError(null);
        setActiveNumericID(gameID);
        try {
            const response = await axios.get(`/api/games/${gameID}`);
            setSelectedGame(response.data);
        } catch (err) {
            setError('Failed to fetch game details.');
            setActiveNumericID(null);
        } finally {
            setLoading(false);
        }
    };

    const topDeals =
        games && games.length > 0
            ? [...games]
                  .sort((a, b) => (parseFloat(b.savings) || 0) - (parseFloat(a.savings) || 0))
                  .slice(0, 5)
            : [];

    const activeDeal = topDeals[heroIndex] || topDeals[0];

    const handlePrevHero = () => {
        setHeroIndex((prev) => (prev === 0 ? topDeals.length - 1 : prev - 1));
    };

    const handleNextHero = () => {
        setHeroIndex((prev) => (prev === topDeals.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5] font-sans antialiased flex flex-col">
            <Head title="Deals" />
            <Navbar />

            <main className="flex-grow mx-auto w-full max-w-7xl px-6 py-8">
                {/* Quiet Page Header + Search */}
                <div className="mb-8 flex flex-col gap-6 border-b border-[#eef0f5]/[0.08] pb-8 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h1 className="text-[28px] sm:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#eef0f5]">
                            Game deals
                        </h1>
                        <p className="mt-1.5 text-[14px] text-[#a3a9b8]">
                            Compare live prices across Steam, GOG, Epic Games, and partner storefronts
                        </p>
                    </div>
                    <SearchBar onSearch={handleSearch} />
                </div>

                {/* Featured Discount Banner */}
                {topDeals.length > 0 && !selectedGame && activeDeal && (
                    <div className="mb-8 rounded-2xl border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex-1 min-w-0 w-full">
                            <div className="flex flex-wrap items-center gap-3 mb-3 text-[12px]">
                                <span className="font-mono tabular-nums text-[#4cc38a] bg-[#4cc38a]/10 border border-[#4cc38a]/25 px-2.5 py-0.5 rounded">
                                    -{Math.round(parseFloat(activeDeal.savings || 0))}% discount
                                </span>
                                <span className="font-mono tabular-nums text-[#7a8296]">
                                    Deal {heroIndex + 1} of {topDeals.length}
                                </span>
                            </div>

                            <h2 className="text-[24px] sm:text-[28px] font-medium leading-[1.2] tracking-[-0.015em] text-[#eef0f5] mb-2 truncate">
                                {activeDeal.title || activeDeal.external}
                            </h2>
                            <p className="text-[14px] text-[#a3a9b8] mb-5">
                                Top percentage discount from the current result set across verified stores.
                            </p>

                            <div className="flex flex-wrap items-center gap-4">
                                <div className="flex items-baseline gap-2.5 font-mono tabular-nums">
                                    <span className="text-[24px] font-medium text-[#eef0f5]">
                                        ${parseFloat(activeDeal.salePrice || activeDeal.cheapest || 0).toFixed(2)}
                                    </span>
                                    {activeDeal.normalPrice && (
                                        <span className="text-[14px] text-[#7a8296] line-through">
                                            ${parseFloat(activeDeal.normalPrice).toFixed(2)}
                                        </span>
                                    )}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleSelectGame(activeDeal.gameID)}
                                    className="inline-flex h-10 items-center rounded-lg bg-[#eef0f5] px-4 text-[14px] font-medium text-[#0b0d14] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] hover:bg-white transition-colors duration-150 active:scale-[0.98]"
                                >
                                    View deal comparison
                                </button>

                                <div className="ml-auto flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={handlePrevHero}
                                        aria-label="Previous deal"
                                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#eef0f5]/[0.1] bg-[#1a1e28] text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#232836] transition-colors duration-150"
                                    >
                                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="m15 19-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleNextHero}
                                        aria-label="Next deal"
                                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#eef0f5]/[0.1] bg-[#1a1e28] text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#232836] transition-colors duration-150"
                                    >
                                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center gap-1.5 mt-5">
                                {topDeals.map((_, i) => (
                                    <button
                                        type="button"
                                        key={i}
                                        onClick={() => setHeroIndex(i)}
                                        className={`h-1.5 rounded-full transition-colors duration-150 ${
                                            i === heroIndex ? 'w-6 bg-[#3b82f6]' : 'w-1.5 bg-[#1a1e28] hover:bg-[#7a8296]'
                                        }`}
                                        aria-label={`Go to deal ${i + 1}`}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="w-full md:w-56 shrink-0 aspect-[16/9] md:aspect-[4/3] overflow-hidden rounded-xl border border-[#eef0f5]/[0.08] bg-[#07080d]">
                            <img
                                src={activeDeal.thumb}
                                alt={activeDeal.title || activeDeal.external}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                )}

                <div className="flex flex-col lg:flex-row gap-8">
                    <div className="w-full lg:w-72 shrink-0">
                        <FilterSidebar
                            filters={filters}
                            setFilters={setFilters}
                            onApply={handleApplyFilters}
                        />
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="mb-6 flex items-center justify-between gap-4">
                            <h2 className="text-[20px] font-medium text-[#eef0f5]">
                                {selectedGame ? 'Deal comparison' : resultsTitle}
                            </h2>
                            {!loading && !selectedGame && games.length > 0 && (
                                <span className="font-mono tabular-nums text-[12px] text-[#7a8296]">
                                    {games.length} results
                                </span>
                            )}
                        </div>

                        {loading && (
                            <div className="flex flex-col items-center justify-center py-20 rounded-2xl border border-[#eef0f5]/[0.08] bg-[#11141c]">
                                <div className="animate-spin rounded-full h-8 w-8 border-2 border-[#1a1e28] border-t-[#3b82f6] mb-4" />
                                <p className="text-[14px] text-[#a3a9b8]">Loading storefront deals</p>
                            </div>
                        )}

                        {error && (
                            <div className="rounded-lg border border-[#e5484d]/30 bg-[#e5484d]/10 px-4 py-3 text-[14px] text-[#fca5a5] mb-6">
                                {error}
                            </div>
                        )}

                        {!loading && (
                            <>
                                {selectedGame && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSelectedGame(null);
                                            setActiveNumericID(null);
                                        }}
                                        className="mb-6 inline-flex items-center gap-2 text-[14px] text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
                                    >
                                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M19 12H5m5-5-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        <span>Back to {resultsTitle}</span>
                                    </button>
                                )}

                                {selectedGame ? (
                                    <DealDetails
                                        gameData={selectedGame}
                                        stores={stores}
                                        selectedGameID={activeNumericID}
                                    />
                                ) : (
                                    <GameList games={games} onSelectGame={handleSelectGame} />
                                )}

                                {games.length === 0 && !selectedGame && !error && (
                                    <div className="text-center py-16 bg-[#11141c] rounded-2xl border border-[#eef0f5]/[0.08]">
                                        <p className="text-[16px] text-[#a3a9b8] mb-2">
                                            {hasSearched ? 'No games or deals matched your filters' : 'Search a title to compare deals'}
                                        </p>
                                        <p className="text-[13px] text-[#7a8296]">
                                            Adjust the price cap, Metacritic threshold, or search query.
                                        </p>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Home;
