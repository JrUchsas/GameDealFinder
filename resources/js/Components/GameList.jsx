import React from 'react';

const GameList = ({ games, onSelectGame }) => {
    if (games.length === 0) return null;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {games.map((game) => {
                const title = game.title || game.external;
                const savings = Math.round(parseFloat(game.savings) || 0);

                return (
                    <button
                        type="button"
                        key={game.gameID}
                        onClick={() => onSelectGame(game.gameID)}
                        className="group text-left rounded-xl border border-[#eef0f5]/[0.08] bg-[#11141c] overflow-hidden hover:border-[#eef0f5]/20 hover:bg-[#151924] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] flex flex-col"
                    >
                        <div className="w-full h-36 bg-[#07080d] border-b border-[#eef0f5]/[0.08] overflow-hidden">
                            <img
                                src={game.thumb}
                                alt={title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="p-4 flex-1 flex flex-col justify-between w-full">
                            <h3 className="text-[15px] font-medium leading-[1.35] text-[#eef0f5] line-clamp-2">
                                {title}
                            </h3>

                            {game.salePrice ? (
                                <div className="mt-4 pt-3 border-t border-[#eef0f5]/[0.06] flex items-baseline justify-between gap-2">
                                    <div className="flex items-baseline gap-2 font-mono tabular-nums">
                                        <span className="text-[16px] font-medium text-[#eef0f5]">
                                            ${parseFloat(game.salePrice).toFixed(2)}
                                        </span>
                                        {game.normalPrice && parseFloat(game.normalPrice) > parseFloat(game.salePrice) && (
                                            <span className="text-[12px] text-[#7a8296] line-through">
                                                ${parseFloat(game.normalPrice).toFixed(2)}
                                            </span>
                                        )}
                                    </div>

                                    {savings > 0 && (
                                        <span className="font-mono tabular-nums text-[12px] font-medium text-[#4cc38a]">
                                            -{savings}%
                                        </span>
                                    )}
                                </div>
                            ) : (
                                <div className="mt-4 pt-3 border-t border-[#eef0f5]/[0.06] flex items-baseline justify-between font-mono tabular-nums">
                                    <span className="text-[12px] text-[#7a8296]">Cheapest</span>
                                    <span className="text-[15px] font-medium text-[#eef0f5]">
                                        ${parseFloat(game.cheapest || 0).toFixed(2)}
                                    </span>
                                </div>
                            )}
                        </div>
                    </button>
                );
            })}
        </div>
    );
};

export default GameList;
