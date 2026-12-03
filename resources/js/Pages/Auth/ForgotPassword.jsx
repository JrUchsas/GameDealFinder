import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <GuestLayout>
            <Head title="Reset password" />

            <div className="mb-4">
                <h1 className="text-[20px] font-medium tracking-[-0.015em] text-[#eef0f5]">
                    Reset your password
                </h1>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-[#a3a9b8]">
                    Enter your account email and we will send a password reset link.
                </p>
            </div>

            {status && (
                <div className="mb-4 rounded-lg border border-[#4cc38a]/30 bg-[#4cc38a]/10 px-3 py-2 text-[13px] text-[#4cc38a]">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
                <div>
                    <InputLabel htmlFor="email" value="Email" />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-1.5 block w-full"
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    <InputError message={errors.email} className="mt-1.5" />
                </div>

                <div className="pt-2 flex items-center justify-between gap-4 border-t border-[#eef0f5]/[0.08]">
                    <Link
                        href={route('login')}
                        className="text-[13px] text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
                    >
                        Back to sign in
                    </Link>

                    <PrimaryButton disabled={processing}>
                        Send reset link
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
