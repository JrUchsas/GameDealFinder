import PrimaryButton from '@/Components/PrimaryButton';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();

        post(route('verification.send'));
    };

    return (
        <GuestLayout>
            <Head title="Email verification" />

            <div className="mb-4">
                <h1 className="text-[20px] font-medium tracking-[-0.015em] text-[#eef0f5]">
                    Verify your email
                </h1>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-[#a3a9b8]">
                    Click the verification link sent to your email address. If you did not receive it, request another link below.
                </p>
            </div>

            {status === 'verification-link-sent' && (
                <div className="mb-4 rounded-lg border border-[#4cc38a]/30 bg-[#4cc38a]/10 px-3 py-2 text-[13px] text-[#4cc38a]">
                    A new verification link has been sent to your email address.
                </div>
            )}

            <form onSubmit={submit}>
                <div className="pt-4 flex items-center justify-between gap-4 border-t border-[#eef0f5]/[0.08]">
                    <PrimaryButton disabled={processing}>
                        Resend verification email
                    </PrimaryButton>

                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="text-[13px] text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
                    >
                        Log out
                    </Link>
                </div>
            </form>
        </GuestLayout>
    );
}
