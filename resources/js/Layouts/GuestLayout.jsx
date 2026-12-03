import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#0b0d14] px-6 py-12 text-[#eef0f5] antialiased">
            <Link
                href="/"
                className="flex items-center gap-2.5 text-[16px] font-medium tracking-[-0.01em] text-[#eef0f5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] rounded-md"
            >
                <ApplicationLogo className="h-[18px] w-[18px]" />
                <span>Game Deal Finder</span>
            </Link>

            <div className="mt-6 w-full overflow-hidden rounded-2xl border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 sm:max-w-md sm:p-8">
                {children}
            </div>

            <div className="mt-6 text-[13px] text-[#7a8296]">
                <Link href="/deals" className="hover:text-[#eef0f5] transition-colors duration-150">
                    Continue browsing deals as guest
                </Link>
            </div>
        </div>
    );
}
