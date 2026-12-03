import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Head, Link, usePage } from '@inertiajs/react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import DealDetails from '../Components/DealDetails';
import { useTranslation } from 'react-i18next';

function Profile() {
    const [savedGames, setSavedGames] = useState([]);
    const [selectedGame, setSelectedGame] = useState(null);
    const [activeNumericID, setActiveNumericID] = useState(null);
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [detailsLoading, setDetailsLoading] = useState(false);
    const [crackData, setCrackData] = useState({});
    const [error, setError] = useState(null);
    const [preferences, setPreferences] = useState({ language: 'en', currency: 'USD' });
    const [prefSaving, setPrefSaving] = useState(false);
    const [prefMessage, setPrefMessage] = useState('');

    const { auth } = usePage().props;
    const { t, i18n } = useTranslation();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [gamesRes, storesRes, prefRes] = await Promise.all([
                    axios.get('/api/user/saved-games'),
                    axios.get('/api/stores'),
                    axios.get('/api/user/preferences'),
                ]);

                setSavedGames(gamesRes.data);
                setStores(storesRes.data);
                setPreferences(prefRes.data);

                gamesRes.data.forEach((game) => {
                    fetchCrackStatus(game.title);
                });
            } catch (err) {
                console.error('Error fetching profile data:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleSelectGame = async (game) => {
        setDetailsLoading(true);
        setError(null);
        let gameID = game.game_id;

        try {
            if (isNaN(gameID)) {
                const searchRes = await axios.get(`/api/games/search?title=${encodeURIComponent(game.title)}`);
                const match =
                    searchRes.data.find((g) => g.external.toLowerCase() === game.title.toLowerCase()) ||
                    searchRes.data[0];
                if (match) {
                    gameID = match.gameID;
                } else {
                    throw new Error('Could not find numeric ID for this game.');
                }
            }

            setActiveNumericID(gameID);
            const response = await axios.get(`/api/games/${gameID}`);
            setSelectedGame(response.data);
        } catch (err) {
            console.error('Failed to fetch game details:', err);
            setError('Could not load game details. Please try again.');
            setActiveNumericID(null);
        } finally {
            setDetailsLoading(false);
        }
    };

    const fetchCrackStatus = async (title) => {
        try {
            const response = await axios.get(`/api/user/crack-status/${encodeURIComponent(title)}`);
            const info = response.data;

            setCrackData((prev) => ({
                ...prev,
                [title]: info,
            }));
        } catch (err) {
            setCrackData((prev) => ({ ...prev, [title]: null }));
        }
    };

    const removeGame = async (e, gameId) => {
        e.stopPropagation();
        try {
            await axios.delete(`/api/user/saved-games/${gameId}`);
            setSavedGames(savedGames.filter((g) => g.game_id !== gameId));
        } catch (err) {
            console.error('Error removing game:', err);
        }
    };

    const handleSavePreferences = async () => {
        setPrefSaving(true);
        setPrefMessage('');
        try {
            const res = await axios.put('/api/user/preferences', preferences);
            setPreferences(res.data);
            i18n.changeLanguage(res.data.language);
            setPrefMessage('Preferences saved');
            setTimeout(() => setPrefMessage(''), 3000);
        } catch (err) {
            setPrefMessage('Failed to save preferences.');
        } finally {
            setPrefSaving(false);
        }
    };

    const getCleanTitle = (title) => {
        return title
            .replace(/\b(DIRECTORS?|CUT|GOTY|GAME OF THE YEAR|DELUXE|ULTIMATE|ENHANCED|REMASTERED|REMAKE|EDITION)\b/gi, '')
            .trim();
    };

    const open1337x = (e, gameTitle) => {
        e.stopPropagation();
        const cleanName = getCleanTitle(gameTitle);
        window.open(`https://1337x.to/search/${encodeURIComponent(cleanName)}/1/`, '_blank', 'noopener,noreferrer');
    };

    const openFitGirl = (e, gameTitle) => {
        e.stopPropagation();
        const cleanName = getCleanTitle(gameTitle);
        window.open(`https://fitgirl-repacks.site/?s=${encodeURIComponent(cleanName)}`, '_blank', 'noopener,noreferrer');
    };

    const openDodi = (e, gameTitle) => {
        e.stopPropagation();
        const cleanName = getCleanTitle(gameTitle);
        window.open(`https://dodi-repacks.site/?s=${encodeURIComponent(cleanName)}`, '_blank', 'noopener,noreferrer');
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5] font-sans antialiased flex flex-col">
                <Navbar />
                <div className="flex-grow flex flex-col items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-2 border-[#1a1e28] border-t-[#3b82f6] mb-3" />
                    <p className="text-[14px] text-[#a3a9b8]">Loading wishlist</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5] font-sans antialiased flex flex-col">
            <Head title="Wishlist & Preferences" />
            <Navbar />

            <main className="flex-grow mx-auto w-full max-w-7xl px-6 py-8">
                {/* Preferences Section */}
                <section className="mb-10 rounded-2xl border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 sm:p-8 max-w-2xl">
                    <div className="flex items-center justify-between gap-4 border-b border-[#eef0f5]/[0.08] pb-4 mb-6">
                        <div className="flex items-center gap-2.5">
                            <svg className="h-4 w-4 text-[#7a8296]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                                <path d="M4 7h10m4 0h2M4 17h4m4 0h8M14 5v4M8 15v4" strokeLinecap="round" />
                            </svg>
                            <h2 className="text-[18px] font-medium text-[#eef0f5]">
                                {t('Preferences')}
                            </h2>
                        </div>
                        {auth?.user?.name && (
                            <span className="font-mono text-[12px] text-[#7a8296]">
                                {auth.user.name}
                            </span>
                        )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[13px] text-[#a3a9b8] mb-1.5">
                                {t('Language')}
                            </label>
                            <select
                                value={preferences.language}
                                onChange={(e) => setPreferences((prev) => ({ ...prev, language: e.target.value }))}
                                className="h-10 w-full rounded-lg border border-[#eef0f5]/[0.1] bg-[#07080d] px-3 text-[14px] text-[#eef0f5] focus:border-[#3b82f6] focus:outline-none focus:ring-1 focus:ring-[#3b82f6]"
                            >
                                <option value="en">English</option>
                                <option value="es">Español</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-[13px] text-[#a3a9b8] mb-1.5">
                                {t('Currency')}
                            </label>
                            <select
                                value={preferences.currency}
                                onChange={(e) => setPreferences((prev) => ({ ...prev, currency: e.target.value }))}
                                className="h-10 w-full rounded-lg border border-[#eef0f5]/[0.1] bg-[#07080d] px-3 text-[14px] text-[#eef0f5] focus:border-[#3b82f6] focus:outline-none focus:ring-1 focus:ring-[#3b82f6]"
                            >
                                <option value="USD">USD ($)</option>
                                <option value="EUR">EUR (€)</option>
                                <option value="GBP">GBP (£)</option>
                            </select>
                        </div>
                    </div>

                    <div className="mt-6 flex items-center gap-4">
                        <button
                            type="button"
                            onClick={handleSavePreferences}
                            disabled={prefSaving}
                            className="inline-flex h-10 items-center rounded-lg bg-[#eef0f5] px-4 text-[14px] font-medium text-[#0b0d14] hover:bg-white transition-colors duration-150 active:scale-[0.98]"
                        >
                            {prefSaving ? 'Saving' : t('Save Changes')}
                        </button>
                        {prefMessage && (
                            <span
                                className={`text-[13px] ${
                                    prefMessage.includes('saved') ? 'text-[#4cc38a]' : 'text-[#e5484d]'
                                }`}
                            >
                                {prefMessage}
                            </span>
                        )}
                    </div>
                </section>

                {/* Wishlist Header */}
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#eef0f5]/[0.08] pb-6">
                    <div>
                        <h1 className="text-[28px] sm:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#eef0f5]">
                            My wishlist
                        </h1>
                        <p className="mt-1.5 text-[14px] text-[#a3a9b8]">
                            Saved titles and live crack status checks
                        </p>
                    </div>

                    {selectedGame ? (
                        <button
                            type="button"
                            onClick={() => {
                                setSelectedGame(null);
                                setActiveNumericID(null);
                            }}
                            className="inline-flex items-center gap-2 text-[14px] text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
                        >
                            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M19 12H5m5-5-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span>Back to wishlist</span>
                        </button>
                    ) : (
                        <span className="font-mono tabular-nums text-[12px] text-[#7a8296]">
                            {savedGames.length} saved
                        </span>
                    )}
                </div>

                {detailsLoading && (
                    <div className="flex flex-col items-center justify-center py-20 rounded-2xl border border-[#eef0f5]/[0.08] bg-[#11141c]">
                        <div className="animate-spin rounded-full h-8 w-8 border-2 border-[#1a1e28] border-t-[#3b82f6] mb-4" />
                        <p className="text-[14px] text-[#a3a9b8]">Fetching latest store offers</p>
                    </div>
                )}

                {error && !detailsLoading && (
                    <div className="rounded-lg border border-[#e5484d]/30 bg-[#e5484d]/10 px-4 py-3 text-[14px] text-[#fca5a5] mb-8">
                        {error}
                    </div>
                )}

                {!detailsLoading && (
                    <>
                        {selectedGame ? (
                            <DealDetails
                                gameData={selectedGame}
                                stores={stores}
                                selectedGameID={activeNumericID}
                            />
                        ) : savedGames.length === 0 ? (
                            <div className="text-center py-16 bg-[#11141c] rounded-2xl border border-[#eef0f5]/[0.08]">
                                <p className="text-[16px] text-[#a3a9b8] mb-5">
                                    No games saved in your wishlist yet.
                                </p>
                                <Link
                                    href="/deals"
                                    className="inline-flex h-10 items-center rounded-lg bg-[#eef0f5] px-5 text-[14px] font-medium text-[#0b0d14] hover:bg-white transition-colors duration-150"
                                >
                                    Browse deals
                                </Link>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {savedGames.map((game) => {
                                    const info = crackData[game.title];
                                    const isCracked = info && info.is_cracked;
                                    const isUnreleased = info && info.is_unreleased_game;
                                    const group = info && info.hacked_groups;

                                    return (
                                        <div
                                            key={game.game_id || game._id}
                                            onClick={() => handleSelectGame(game)}
                                            className="rounded-2xl border border-[#eef0f5]/[0.08] bg-[#11141c] overflow-hidden flex flex-col hover:border-[#eef0f5]/20 transition-colors duration-150 cursor-pointer"
                                        >
                                            <div className="w-full h-44 bg-[#07080d] border-b border-[#eef0f5]/[0.08] overflow-hidden">
                                                <img src={game.thumb} alt={game.title} className="w-full h-full object-cover" />
                                            </div>

                                            <div className="p-6 flex-grow flex flex-col">
                                                <h3 className="text-[17px] font-medium leading-[1.35] text-[#eef0f5] line-clamp-2 mb-3">
                                                    {game.title}
                                                </h3>

                                                <div className="flex flex-wrap items-center gap-2 mb-4 text-[12px] font-mono">
                                                    <span
                                                        className={`px-2.5 py-0.5 rounded border ${
                                                            isCracked
                                                                ? 'border-[#4cc38a]/30 bg-[#4cc38a]/10 text-[#4cc38a]'
                                                                : isUnreleased
                                                                ? 'border-[#3b82f6]/30 bg-[#3b82f6]/10 text-[#3b82f6]'
                                                                : info
                                                                ? 'border-[#e5484d]/30 bg-[#e5484d]/10 text-[#e5484d]'
                                                                : 'border-[#eef0f5]/[0.08] bg-[#1a1e28] text-[#7a8296]'
                                                        }`}
                                                    >
                                                        {isCracked ? 'Cracked' : isUnreleased ? 'Unreleased' : info ? 'Uncracked' : 'Checking'}
                                                    </span>

                                                    {isCracked && group && (
                                                        <span className="px-2 py-0.5 rounded border border-[#eef0f5]/[0.08] bg-[#07080d] text-[#a3a9b8]">
                                                            {group}
                                                        </span>
                                                    )}
                                                </div>

                                                {isCracked && (
                                                    <div className="mb-4 rounded-xl border border-[#eef0f5]/[0.08] bg-[#07080d] p-3 space-y-1.5">
                                                        <span className="text-[11px] text-[#7a8296] block mb-1">
                                                            Mirror search
                                                        </span>

                                                        <button
                                                            type="button"
                                                            onClick={(e) => openFitGirl(e, game.title)}
                                                            className="w-full rounded-lg border border-[#eef0f5]/[0.08] bg-[#11141c] hover:bg-[#1a1e28] text-[#eef0f5] py-1.5 px-3 text-[12px] font-medium flex items-center justify-between transition-colors duration-150"
                                                        >
                                                            <span>FitGirl Repacks</span>
                                                            <span className="text-[#7a8296]">→</span>
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={(e) => openDodi(e, game.title)}
                                                            className="w-full rounded-lg border border-[#eef0f5]/[0.08] bg-[#11141c] hover:bg-[#1a1e28] text-[#eef0f5] py-1.5 px-3 text-[12px] font-medium flex items-center justify-between transition-colors duration-150"
                                                        >
                                                            <span>DODI Repacks</span>
                                                            <span className="text-[#7a8296]">→</span>
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={(e) => open1337x(e, game.title)}
                                                            className="w-full rounded-lg border border-[#eef0f5]/[0.08] bg-[#11141c] hover:bg-[#1a1e28] text-[#eef0f5] py-1.5 px-3 text-[12px] font-medium flex items-center justify-between transition-colors duration-150"
                                                        >
                                                            <span>1337x Torrents</span>
                                                            <span className="text-[#7a8296]">→</span>
                                                        </button>
                                                    </div>
                                                )}

                                                <div className="mt-auto pt-3 border-t border-[#eef0f5]/[0.06] flex items-center justify-between text-[12px]">
                                                    <span className="text-[#7a8296]">Open comparison →</span>
                                                    <button
                                                        type="button"
                                                        onClick={(e) => removeGame(e, game.game_id)}
                                                        className="text-[#e5484d] hover:text-[#fca5a5] font-medium transition-colors duration-150"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </>
                )}
            </main>

            <Footer />
        </div>
    );
}

export default Profile;
