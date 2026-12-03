import Navbar from '@/Components/Navbar';
import Footer from '@/Components/Footer';

export default function AuthenticatedLayout({ header, children }) {
    return (
        <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5] font-sans antialiased flex flex-col">
            <Navbar />

            {header && (
                <div className="border-b border-[#eef0f5]/[0.08] bg-[#07080d]/50">
                    <div className="mx-auto max-w-7xl px-6 py-6">
                        {header}
                    </div>
                </div>
            )}

            <main className="flex-grow">{children}</main>

            <Footer />
        </div>
    );
}
