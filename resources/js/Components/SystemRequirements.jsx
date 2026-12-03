import React from 'react';

function ExternalIcon() {
    return (
        <svg className="h-3.5 w-3.5 text-[#7a8296]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M14 5h5v5m0-5L10 14M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

const SystemRequirements = ({ details }) => {
    const gameName = details?.name || details?.name_original || '';

    if (!details || !details.platforms) {
        return (
            <div className="rounded-xl border border-[#eef0f5]/[0.08] bg-[#07080d] p-6">
                <h3 className="text-[16px] font-medium text-[#eef0f5] mb-1.5">
                    System requirements
                </h3>
                <p className="text-[13px] text-[#7a8296]">
                    Hardware requirements data is unavailable for this title.
                </p>
            </div>
        );
    }

    const pcPlatform = details.platforms.find((p) => p.platform.name === 'PC');
    const requirements = pcPlatform?.requirements;
    const isPC = details.platforms.some((p) => p.platform.name === 'PC');
    const hasRequirementsText = requirements && (requirements.minimum || requirements.recommended);

    const formatReq = (text) => {
        if (!text) return null;
        return text.split('\n').map((line, i) => (
            <p key={i} className="mb-1 last:mb-0">
                {line}
            </p>
        ));
    };

    return (
        <div className="rounded-xl border border-[#eef0f5]/[0.08] bg-[#07080d] p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#eef0f5]/[0.08] pb-4 mb-6">
                <div className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-[#7a8296]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <rect x="7" y="7" width="10" height="10" rx="1.5" />
                        <path d="M9 4v3m6-3v3M9 17v3m6-3v3M4 9h3m-3 6h3m10-6h3m-3 6h3" strokeLinecap="round" />
                    </svg>
                    <h3 className="text-[16px] font-medium text-[#eef0f5]">
                        System requirements (PC)
                    </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <a
                        href={`https://www.systemrequirementslab.com/cyri/search?q=${encodeURIComponent(gameName)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#eef0f5]/[0.1] bg-[#1a1e28] px-3 py-1.5 text-[12px] font-medium text-[#eef0f5] hover:bg-[#232836] transition-colors duration-150"
                    >
                        <span>Can I Run It</span>
                        <ExternalIcon />
                    </a>

                    <a
                        href={`https://store.steampowered.com/search/?term=${encodeURIComponent(gameName)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#eef0f5]/[0.08] bg-[#11141c] px-3 py-1.5 text-[12px] font-medium text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#1a1e28] transition-colors duration-150"
                    >
                        <span>Steam specs</span>
                        <ExternalIcon />
                    </a>

                    <a
                        href={`https://www.pcgamingwiki.com/w/index.php?search=${encodeURIComponent(gameName)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#eef0f5]/[0.08] bg-[#11141c] px-3 py-1.5 text-[12px] font-medium text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#1a1e28] transition-colors duration-150"
                    >
                        <span>PCGamingWiki</span>
                        <ExternalIcon />
                    </a>
                </div>
            </div>

            {hasRequirementsText ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {requirements.minimum && (
                        <div>
                            <h4 className="text-[13px] font-medium text-[#a3a9b8] mb-2">
                                Minimum requirements
                            </h4>
                            <div className="rounded-lg border border-[#eef0f5]/[0.08] bg-[#11141c] p-4 text-[13px] leading-[1.6] text-[#a3a9b8]">
                                {formatReq(requirements.minimum)}
                            </div>
                        </div>
                    )}

                    {requirements.recommended && (
                        <div>
                            <h4 className="text-[13px] font-medium text-[#eef0f5] mb-2">
                                Recommended requirements
                            </h4>
                            <div className="rounded-lg border border-[#eef0f5]/[0.08] bg-[#11141c] p-4 text-[13px] leading-[1.6] text-[#a3a9b8]">
                                {formatReq(requirements.recommended)}
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                <div className="rounded-lg border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 text-center">
                    <p className="text-[14px] text-[#a3a9b8] mb-4">
                        {isPC
                            ? `RAWG does not list formatted PC specs for "${gameName}". Check external spec pages below.`
                            : 'This game is primarily listed for non-PC platforms.'}
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                        <a
                            href={`https://www.systemrequirementslab.com/cyri/search?q=${encodeURIComponent(gameName)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#eef0f5] px-4 text-[13px] font-medium text-[#0b0d14] hover:bg-white transition-colors duration-150"
                        >
                            <span>Check on Can You RUN It</span>
                        </a>
                        <a
                            href={`https://store.steampowered.com/search/?term=${encodeURIComponent(gameName)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#eef0f5]/[0.1] bg-[#1a1e28] px-4 text-[13px] font-medium text-[#eef0f5] hover:bg-[#232836] transition-colors duration-150"
                        >
                            <span>Check Steam specs</span>
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SystemRequirements;
