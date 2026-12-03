import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import ApplicationLogo from './ApplicationLogo';

export default function Footer() {
    const { auth } = usePage().props;
    const user = auth ? auth.user : null;

    return (
        <footer className="mt-auto border-t border-[#eef0f5]/[0.08] bg-[#07080d]">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between text-[13px] text-[#7a8296]">
                <div className="flex items-center gap-3">
                    <ApplicationLogo className="h-[16px] w-[16px]" />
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
    );
}
