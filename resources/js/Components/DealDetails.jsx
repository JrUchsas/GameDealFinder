import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, usePage } from '@inertiajs/react';
import PriceHistory from './PriceHistory';
import SystemRequirements from './SystemRequirements';

function StarIcon({ filled }) {
    return (
        <svg
            className={`h-4 w-4 ${filled ? 'text-[#eab308]' : 'text-[#7a8296]/40'}`}
            viewBox="0 0 24 24"
            fill={filled ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
        >
            <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 16.9 6.6 19.8l1-6.1-4.4-4.3 6.1-.9L12 3Z" strokeLinejoin="round" />
        </svg>
    );
}

const DealDetails = ({ gameData, stores, selectedGameID }) => {
    const [saveLoading, setSaveLoading] = useState(false);
    const [saveMessage, setSaveMessage] = useState('');
    const [rawgDetails, setRawgDetails] = useState(null);
    const [rawgLoading, setRawgLoading] = useState(false);
    const [crackInfo, setCrackInfo] = useState(null);
    const [crackLoading, setCrackLoading] = useState(false);

    // Community Comments & Rating State
    const [commentsData, setCommentsData] = useState({ comments: [], avg_rating: null, total_reviews: 0 });
    const [commentInput, setCommentInput] = useState('');
    const [ratingInput, setRatingInput] = useState(5);
    const [commentSubmitting, setCommentSubmitting] = useState(false);
    const [commentError, setCommentError] = useState('');

    const { auth } = usePage().props;
    const isAuthenticated = !!(auth && auth.user);

    useEffect(() => {
        if (gameData && gameData.info) {
            fetchRawgDetails(gameData.info.title);
            fetchCrackInfo(gameData.info.title);
            fetchComments(gameData.info.title);
        }
    }, [gameData]);

    const fetchRawgDetails = async (title) => {
        setRawgLoading(true);
        try {
            const response = await axios.get(`/api/games/details/${encodeURIComponent(title)}`);
            setRawgDetails(response.data);
        } catch (err) {
            console.error('Failed to fetch RAWG details:', err);
        } finally {
            setRawgLoading(false);
        }
    };

    const fetchCrackInfo = async (title) => {
        setCrackLoading(true);
        try {
            const response = await axios.get(`/api/user/crack-status/${encodeURIComponent(title)}`);
            setCrackInfo(response.data);
        } catch (err) {
            console.error('Failed to fetch crack status:', err);
        } finally {
            setCrackLoading(false);
        }
    };

    const fetchComments = async (title) => {
        try {
            const response = await axios.get(`/api/comments/${encodeURIComponent(title)}`);
            setCommentsData(response.data);
        } catch (err) {
            console.error('Failed to fetch comments:', err);
        }
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) {
            setCommentError('Sign in to post a review.');
            return;
        }
        if (!commentInput.trim()) return;

        setCommentSubmitting(true);
        setCommentError('');
        try {
            await axios.post('/api/comments', {
                game_title: gameData.info.title,
                rating: ratingInput,
                comment: commentInput,
            });
            setCommentInput('');
            fetchComments(gameData.info.title);
        } catch (err) {
            setCommentError(err.response?.data?.error || 'Failed to post review.');
        } finally {
            setCommentSubmitting(false);
        }
    };

    if (!gameData) return null;

    const handleSave = async () => {
        if (!isAuthenticated) {
            setSaveMessage('Sign in to save games to your wishlist');
            return;
        }
        setSaveLoading(true);
        setSaveMessage('');
        try {
            const idToSend = (selectedGameID || gameData.info.title || 'unknown').toString();

            await axios.post('/api/user/saved-games', {
                gameId: idToSend,
                title: gameData.info.title,
                thumb: gameData.info.thumb,
            });
            setSaveMessage('Saved to wishlist');
        } catch (err) {
            setSaveMessage(err.response?.data?.error || 'Failed to save game');
        } finally {
            setSaveLoading(false);
        }
    };

    const getCleanTitle = (title) => {
        return title
            .replace(/\b(DIRECTORS?|CUT|GOTY|GAME OF THE YEAR|DELUXE|ULTIMATE|ENHANCED|REMASTERED|REMAKE|EDITION)\b/gi, '')
            .trim();
    };

    const open1337x = () => {
        const cleanName = getCleanTitle(gameData.info.title);
        window.open(`https://1337x.to/search/${encodeURIComponent(cleanName)}/1/`, '_blank', 'noopener,noreferrer');
    };

    const openFitGirl = () => {
        const cleanName = getCleanTitle(gameData.info.title);
        window.open(`https://fitgirl-repacks.site/?s=${encodeURIComponent(cleanName)}`, '_blank', 'noopener,noreferrer');
    };

    const openDodi = () => {
        const cleanName = getCleanTitle(gameData.info.title);
        window.open(`https://dodi-repacks.site/?s=${encodeURIComponent(cleanName)}`, '_blank', 'noopener,noreferrer');
    };

    const getStoreName = (storeID) => {
        const store = stores.find((s) => s.storeID.toString() === storeID.toString());
        return store ? store.storeName : 'Unknown Store';
    };

    const getStoreIcon = (storeID) => {
        const store = stores.find((s) => s.storeID.toString() === storeID.toString());
        return store ? `https://www.cheapshark.com${store.images.icon}` : null;
    };

    const getPromoCode = (storeName) => {
        const sName = (storeName || '').toLowerCase();
        if (sName.includes('fanatical')) return { code: 'FANATICAL10', discountPct: 10 };
        if (sName.includes('greenman')) return { code: 'GMG10', discountPct: 10 };
        if (sName.includes('humble')) return { code: 'HUMBLE5', discountPct: 5 };
        if (sName.includes('gamersgate')) return { code: 'GG5', discountPct: 5 };
        return null;
    };

    return (
        <div className="rounded-2xl border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left Sidebar: Cover + Key Figures */}
                <div className="w-full lg:w-72 shrink-0">
                    <div className="lg:sticky lg:top-24 space-y-4">
                        <div className="overflow-hidden rounded-xl border border-[#eef0f5]/[0.08] bg-[#07080d] aspect-[3/4]">
                            <img
                                src={rawgDetails?.background_image || gameData.info.thumb}
                                alt={gameData.info.title}
                                className="w-full h-full object-contain"
                            />
                        </div>

                        <div className="rounded-xl border border-[#eef0f5]/[0.08] bg-[#07080d] divide-y divide-[#eef0f5]/[0.06]">
                            <div className="flex items-center justify-between px-4 py-3 text-[13px]">
                                <span className="text-[#a3a9b8]">All-time low</span>
                                <span className="font-mono tabular-nums text-[15px] font-medium text-[#4cc38a]">
                                    ${parseFloat(gameData.cheapestPriceEver.price || 0).toFixed(2)}
                                </span>
                            </div>

                            {rawgDetails?.metacritic && (
                                <div className="flex items-center justify-between px-4 py-3 text-[13px]">
                                    <span className="text-[#a3a9b8]">Metacritic</span>
                                    <span
                                        className={`font-mono tabular-nums text-[15px] font-medium ${
                                            rawgDetails.metacritic > 75
                                                ? 'text-[#4cc38a]'
                                                : rawgDetails.metacritic > 50
                                                ? 'text-[#eef0f5]'
                                                : 'text-[#e5484d]'
                                        }`}
                                    >
                                        {rawgDetails.metacritic}
                                    </span>
                                </div>
                            )}

                            {commentsData.avg_rating && (
                                <div className="flex items-center justify-between px-4 py-3 text-[13px]">
                                    <span className="text-[#a3a9b8]">User rating</span>
                                    <span className="font-mono tabular-nums text-[14px] font-medium text-[#eef0f5] flex items-center gap-1.5">
                                        <StarIcon filled />
                                        <span>{commentsData.avg_rating}</span>
                                        <span className="text-[12px] text-[#7a8296]">({commentsData.total_reviews})</span>
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Column: Title, Actions, Deals, Specs, Chart, Reviews */}
                <div className="flex-1 min-w-0 space-y-8">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-6 border-b border-[#eef0f5]/[0.08] pb-6">
                        <div>
                            <h2 className="text-[28px] sm:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#eef0f5]">
                                {gameData.info.title}
                            </h2>
                            {rawgDetails?.released && (
                                <p className="mt-2 font-mono text-[12px] text-[#7a8296]">
                                    Released {new Date(rawgDetails.released).toLocaleDateString()}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-col items-stretch sm:items-end gap-2.5 w-full sm:w-auto">
                            <button
                                type="button"
                                onClick={handleSave}
                                disabled={saveLoading}
                                className={`inline-flex h-10 items-center justify-center whitespace-nowrap rounded-lg px-5 text-[14px] font-medium transition-colors duration-150 active:scale-[0.98] ${
                                    isAuthenticated
                                        ? 'bg-[#eef0f5] text-[#0b0d14] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] hover:bg-white'
                                        : 'border border-[#eef0f5]/[0.1] bg-[#1a1e28] text-[#7a8296] hover:text-[#a3a9b8]'
                                }`}
                            >
                                {saveLoading ? 'Saving' : 'Save to wishlist'}
                            </button>

                            {rawgDetails?.platforms?.some((p) => p.platform.name === 'PC') && (
                                <a
                                    href={`https://www.systemrequirementslab.com/cyri/search?q=${encodeURIComponent(rawgDetails.name)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-[#eef0f5]/[0.1] bg-[#1a1e28] px-4 text-[13px] font-medium text-[#eef0f5] hover:bg-[#232836] transition-colors duration-150"
                                >
                                    <span>Can I Run It</span>
                                    <svg className="h-3.5 w-3.5 text-[#7a8296]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <path d="M14 5h5v5m0-5L10 14M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </a>
                            )}

                            {saveMessage && (
                                <span
                                    className={`text-[12px] font-medium ${
                                        saveMessage.includes('Saved') ? 'text-[#4cc38a]' : 'text-[#a3a9b8]'
                                    }`}
                                >
                                    {saveMessage}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Crack Status & Mirrors */}
                    <section className="rounded-xl border border-[#eef0f5]/[0.08] bg-[#07080d] p-6">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                            <h3 className="text-[16px] font-medium text-[#eef0f5]">
                                Crack status & mirrors
                            </h3>
                            {crackInfo && (
                                <span
                                    className={`font-mono text-[12px] px-2.5 py-0.5 rounded border ${
                                        crackInfo.is_cracked
                                            ? 'border-[#4cc38a]/30 bg-[#4cc38a]/10 text-[#4cc38a]'
                                            : crackInfo.is_unreleased_game
                                            ? 'border-[#3b82f6]/30 bg-[#3b82f6]/10 text-[#3b82f6]'
                                            : 'border-[#e5484d]/30 bg-[#e5484d]/10 text-[#e5484d]'
                                    }`}
                                >
                                    {crackInfo.is_cracked ? 'Cracked' : crackInfo.is_unreleased_game ? 'Unreleased' : 'Uncracked'}
                                </span>
                            )}
                        </div>

                        {crackLoading ? (
                            <p className="text-[13px] text-[#7a8296] py-2">Checking status</p>
                        ) : crackInfo ? (
                            <div className="space-y-4">
                                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#a3a9b8]">
                                    {crackInfo.readable_status && (
                                        <span>
                                            <span className="text-[#7a8296]">Status: </span>
                                            <span className="text-[#eef0f5]">{crackInfo.readable_status}</span>
                                        </span>
                                    )}
                                    {crackInfo.hacked_groups && (
                                        <span>
                                            <span className="text-[#7a8296]">Group: </span>
                                            <span className="font-mono text-[#eef0f5]">{crackInfo.hacked_groups}</span>
                                        </span>
                                    )}
                                    {crackInfo.protections && (
                                        <span>
                                            <span className="text-[#7a8296]">Protection: </span>
                                            <span className="text-[#eef0f5]">{crackInfo.protections}</span>
                                        </span>
                                    )}
                                    {crackInfo.is_cracked && (
                                        <span className="font-mono text-[12px] text-[#4cc38a]">
                                            Repack verified
                                        </span>
                                    )}
                                </div>

                                {crackInfo.is_cracked && (
                                    <div className="border-t border-[#eef0f5]/[0.08] pt-4">
                                        <p className="text-[12px] text-[#7a8296] mb-3">
                                            Direct mirror search
                                        </p>
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                            <button
                                                type="button"
                                                onClick={openFitGirl}
                                                className="flex items-center justify-between rounded-lg border border-[#eef0f5]/[0.08] bg-[#11141c] px-3.5 py-2.5 text-[13px] font-medium text-[#eef0f5] hover:bg-[#1a1e28] transition-colors duration-150"
                                            >
                                                <span>FitGirl Repacks</span>
                                                <span className="text-[#7a8296]">→</span>
                                            </button>

                                            <button
                                                type="button"
                                                onClick={openDodi}
                                                className="flex items-center justify-between rounded-lg border border-[#eef0f5]/[0.08] bg-[#11141c] px-3.5 py-2.5 text-[13px] font-medium text-[#eef0f5] hover:bg-[#1a1e28] transition-colors duration-150"
                                            >
                                                <span>DODI Repacks</span>
                                                <span className="text-[#7a8296]">→</span>
                                            </button>

                                            <button
                                                type="button"
                                                onClick={open1337x}
                                                className="flex items-center justify-between rounded-lg border border-[#eef0f5]/[0.08] bg-[#11141c] px-3.5 py-2.5 text-[13px] font-medium text-[#eef0f5] hover:bg-[#1a1e28] transition-colors duration-150"
                                            >
                                                <span>1337x Torrents</span>
                                                <span className="text-[#7a8296]">→</span>
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <p className="text-[13px] text-[#7a8296]">
                                Crack status information is unavailable for this title.
                            </p>
                        )}
                    </section>

                    {/* Current Storefront Deals Ledger */}
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-[16px] font-medium text-[#eef0f5]">
                                Current market deals
                            </h3>
                            <span className="font-mono tabular-nums text-[12px] text-[#7a8296]">
                                {gameData.deals.length} stores
                            </span>
                        </div>

                        <div className="rounded-xl border border-[#eef0f5]/[0.08] bg-[#07080d] divide-y divide-[#eef0f5]/[0.06] overflow-hidden">
                            {gameData.deals.map((deal) => {
                                const sName = getStoreName(deal.storeID);
                                const promo = getPromoCode(sName);
                                const basePrice = parseFloat(deal.price) || 0;
                                const finalPrice = promo
                                    ? (basePrice * (1 - promo.discountPct / 100)).toFixed(2)
                                    : basePrice.toFixed(2);

                                return (
                                    <div
                                        key={deal.dealID}
                                        className="flex flex-wrap items-center justify-between gap-4 px-4 py-3.5 hover:bg-[#11141c]/60 transition-colors duration-150"
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="h-9 w-9 shrink-0 rounded-lg border border-[#eef0f5]/[0.08] bg-[#11141c] p-1.5 flex items-center justify-center">
                                                <img src={getStoreIcon(deal.storeID)} alt="" className="w-full h-full object-contain" />
                                            </div>
                                            <div className="min-w-0">
                                                <div className="text-[14px] font-medium text-[#eef0f5] truncate">
                                                    {sName}
                                                </div>
                                                {promo && (
                                                    <div className="mt-0.5 font-mono text-[11px] text-[#4cc38a]">
                                                        Code {promo.code} ({promo.discountPct}% off)
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-6 ml-auto">
                                            <div className="text-right font-mono tabular-nums">
                                                {deal.retailPrice && parseFloat(deal.retailPrice) > parseFloat(finalPrice) && (
                                                    <span className="block text-[11px] text-[#7a8296] line-through">
                                                        ${parseFloat(deal.retailPrice).toFixed(2)}
                                                    </span>
                                                )}
                                                <span className="text-[16px] font-medium text-[#eef0f5]">
                                                    ${finalPrice}
                                                </span>
                                            </div>

                                            <a
                                                href={`https://www.cheapshark.com/redirect?dealID=${deal.dealID}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex h-9 items-center rounded-lg bg-[#eef0f5] px-4 text-[13px] font-medium text-[#0b0d14] hover:bg-white transition-colors duration-150 active:scale-[0.98]"
                                            >
                                                Open store
                                            </a>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    {/* Technical Specs Section */}
                    <section id="specs">
                        {rawgLoading ? (
                            <div className="flex flex-col items-center justify-center p-10 rounded-xl border border-[#eef0f5]/[0.08] bg-[#07080d]">
                                <div className="animate-spin rounded-full h-6 w-6 border-2 border-[#1a1e28] border-t-[#3b82f6] mb-3" />
                                <p className="text-[13px] text-[#7a8296]">Loading PC specifications</p>
                            </div>
                        ) : (
                            <SystemRequirements details={rawgDetails} />
                        )}
                    </section>

                    {/* Price Analytics Section */}
                    <section>
                        <PriceHistory
                            cheapestEver={gameData.cheapestPriceEver}
                            currentDeals={gameData.deals}
                        />
                    </section>

                    {/* Community Reviews & Comments */}
                    <section className="rounded-xl border border-[#eef0f5]/[0.08] bg-[#07080d] p-6">
                        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#eef0f5]/[0.08] pb-4 mb-6">
                            <h3 className="text-[16px] font-medium text-[#eef0f5]">
                                Community reviews
                            </h3>
                            <span className="font-mono tabular-nums text-[13px] text-[#a3a9b8] flex items-center gap-1.5">
                                <StarIcon filled />
                                <span>{commentsData.avg_rating || 'N/A'}</span>
                                <span className="text-[#7a8296]">({commentsData.total_reviews} reviews)</span>
                            </span>
                        </div>

                        {isAuthenticated ? (
                            <form onSubmit={handleAddComment} className="mb-6 rounded-xl border border-[#eef0f5]/[0.08] bg-[#11141c] p-4">
                                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                                    <label className="text-[13px] font-medium text-[#eef0f5]">
                                        Write a review
                                    </label>
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-[12px] text-[#7a8296] mr-1">Rating</span>
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => setRatingInput(star)}
                                                className="p-0.5 rounded focus:outline-none focus-visible:ring-1 focus-visible:ring-[#3b82f6]"
                                                aria-label={`Rate ${star} out of 5`}
                                            >
                                                <StarIcon filled={star <= ratingInput} />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <textarea
                                    rows={3}
                                    value={commentInput}
                                    onChange={(e) => setCommentInput(e.target.value)}
                                    placeholder="Share notes on deal value, PC performance, or store activation"
                                    className="w-full rounded-lg border border-[#eef0f5]/[0.1] bg-[#07080d] p-3 text-[14px] text-[#eef0f5] placeholder-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-1 focus:ring-[#3b82f6]"
                                />

                                {commentError && (
                                    <p className="text-[13px] text-[#e5484d] mt-2">{commentError}</p>
                                )}

                                <div className="mt-3 flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={commentSubmitting || !commentInput.trim()}
                                        className="inline-flex h-9 items-center rounded-lg bg-[#eef0f5] px-4 text-[13px] font-medium text-[#0b0d14] hover:bg-white transition-colors duration-150 disabled:opacity-40"
                                    >
                                        {commentSubmitting ? 'Posting' : 'Post review'}
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <div className="mb-6 rounded-xl border border-[#eef0f5]/[0.08] bg-[#11141c] p-4 text-[13px] text-[#a3a9b8]">
                                <Link href="/login" className="text-[#eef0f5] underline underline-offset-4 hover:text-[#3b82f6] transition-colors duration-150">
                                    Sign in
                                </Link>{' '}
                                to submit a rating or review for this game.
                            </div>
                        )}

                        <div className="space-y-3">
                            {commentsData.comments.length === 0 ? (
                                <p className="text-[13px] text-[#7a8296] py-2">
                                    No community reviews yet.
                                </p>
                            ) : (
                                commentsData.comments.map((rev) => (
                                    <div
                                        key={rev._id}
                                        className="rounded-xl border border-[#eef0f5]/[0.08] bg-[#11141c] p-4"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-[14px] font-medium text-[#eef0f5]">
                                                {rev.user_name}
                                            </span>
                                            <div className="flex items-center gap-0.5">
                                                {[1, 2, 3, 4, 5].map((s) => (
                                                    <StarIcon key={s} filled={s <= rev.rating} />
                                                ))}
                                            </div>
                                        </div>
                                        <p className="text-[14px] leading-[1.55] text-[#a3a9b8]">
                                            {rev.comment}
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default DealDetails;
