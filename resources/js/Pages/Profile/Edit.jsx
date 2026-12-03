import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h1 className="text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[#eef0f5]">
                        Account settings
                    </h1>
                    <p className="mt-1 text-[14px] text-[#a3a9b8]">
                        Manage your profile details, password, and account status
                    </p>
                </div>
            }
        >
            <Head title="Account settings" />

            <div className="py-12">
                <div className="mx-auto max-w-4xl space-y-6 px-6">
                    <div className="rounded-2xl border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 sm:p-8">
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                            className="max-w-xl"
                        />
                    </div>

                    <div className="rounded-2xl border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 sm:p-8">
                        <UpdatePasswordForm className="max-w-xl" />
                    </div>

                    <div className="rounded-2xl border border-[#eef0f5]/[0.08] bg-[#11141c] p-6 sm:p-8">
                        <DeleteUserForm className="max-w-xl" />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
