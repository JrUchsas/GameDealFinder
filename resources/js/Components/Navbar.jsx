import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import ApplicationLogo from './ApplicationLogo';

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

function Navbar() {
    const { auth } = usePage().props;
    const { url } = usePage();
    const user = auth ? auth.user : null;
    const { t } = useTranslation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isActive = (path) => {
        const cleanUrl = url.split('?')[0];
        return cleanUrl === path;
    };

    const linkClass = (path) =>
        isActive(path)
            ? 'text-[#eef0f5] font-medium transition-colors duration-150'
            : 'text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150';

    return (
        <header className="sticky top-0 z-20 border-b border-[#eef0f5]/[0.08] bg-[#0b0d14]/95 backdrop-blur-sm">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                <Link
                    href="/"
                    className="flex items-center gap-2.5 rounded-md text-[16px] font-medium tracking-[-0.01em] text-[#eef0f5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
                >
                    <ApplicationLogo className="h-[18px] w-[18px]" />
                    <span>Game Deal Finder</span>
                </Link>

                <nav className="hidden md:flex items-center gap-6 text-[14px]">
                    <Link href="/deals" className={linkClass('/deals')}>
                        {t('Home') === 'Home' ? 'Deals' : t('Home')}
                    </Link>
                    <Link href="/freebies" className={linkClass('/freebies')}>
                        {t('Freebies')}
                    </Link>

                    <span className="h-4 w-px bg-[#eef0f5]/[0.08]" aria-hidden="true" />

                    {user ? (
                        <>
                            <Link href="/profile" className={linkClass('/profile')}>
                                {t('Profile')}
                            </Link>
                            <Link
                                href="/profile/edit"
                                className={linkClass('/profile/edit')}
                            >
                                Account
                            </Link>
                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="inline-flex h-9 items-center rounded-lg bg-[#1a1e28] border border-[#eef0f5]/[0.1] px-4 text-[13px] font-medium text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#232836] transition-colors duration-150 active:scale-[0.98]"
                            >
                                {t('Logout')}
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150">
                                {t('Login')}
                            </Link>
                            <Link
                                href="/register"
                                className="inline-flex h-9 items-center rounded-lg bg-[#1a1e28] border border-[#eef0f5]/[0.1] px-4 text-[14px] font-medium text-[#eef0f5] hover:bg-[#232836] transition-colors duration-150 active:scale-[0.98]"
                            >
                                {t('Signup')}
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
                    <Link href="/deals" className="block py-2 text-[#eef0f5]" onClick={() => setMobileMenuOpen(false)}>
                        {t('Home') === 'Home' ? 'Deals' : t('Home')}
                    </Link>
                    <Link href="/freebies" className="block py-2 text-[#a3a9b8]" onClick={() => setMobileMenuOpen(false)}>
                        {t('Freebies')}
                    </Link>
                    {user ? (
                        <>
                            <Link href="/profile" className="block py-2 text-[#a3a9b8]" onClick={() => setMobileMenuOpen(false)}>
                                {t('Profile')}
                            </Link>
                            <Link href="/profile/edit" className="block py-2 text-[#a3a9b8]" onClick={() => setMobileMenuOpen(false)}>
                                Account
                            </Link>
                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="block w-full text-left py-2 text-[#e5484d]"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {t('Logout')}
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="block py-2 text-[#a3a9b8]" onClick={() => setMobileMenuOpen(false)}>
                                {t('Login')}
                            </Link>
                            <Link href="/register" className="block py-2 text-[#eef0f5] font-medium" onClick={() => setMobileMenuOpen(false)}>
                                {t('Signup')}
                            </Link>
                        </>
                    )}
                </div>
            )}
        </header>
    );
}

export default Navbar;
