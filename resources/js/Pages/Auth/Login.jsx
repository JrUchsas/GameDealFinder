import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Sign in" />

            <div className="mb-6">
                <h1 className="text-[20px] font-medium tracking-[-0.015em] text-[#eef0f5]">
                    Sign in to your account
                </h1>
                <p className="mt-1 text-[13px] text-[#a3a9b8]">
                    Access your synced wishlist, crack status, and preferences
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
                        autoComplete="username"
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                    />

                    <InputError message={errors.email} className="mt-1.5" />
                </div>

                <div>
                    <InputLabel htmlFor="password" value="Password" />

                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-1.5 block w-full"
                        autoComplete="current-password"
                        onChange={(e) => setData('password', e.target.value)}
                    />

                    <InputError message={errors.password} className="mt-1.5" />
                </div>

                <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center cursor-pointer">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) =>
                                setData('remember', e.target.checked)
                            }
                        />
                        <span className="ms-2 text-[13px] text-[#a3a9b8]">
                            Remember me
                        </span>
                    </label>

                    {canResetPassword && (
                        <Link
                            href={route('password.request')}
                            className="text-[13px] text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
                        >
                            Forgot password?
                        </Link>
                    )}
                </div>

                <div className="pt-2 flex items-center justify-between gap-4 border-t border-[#eef0f5]/[0.08]">
                    <Link
                        href={route('register')}
                        className="text-[13px] text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
                    >
                        Create account
                    </Link>

                    <PrimaryButton disabled={processing}>
                        Sign in
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
