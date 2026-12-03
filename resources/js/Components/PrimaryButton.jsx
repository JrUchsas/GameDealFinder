export default function PrimaryButton({
    className = '',
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            className={
                `inline-flex h-10 items-center justify-center rounded-lg bg-[#eef0f5] px-4 text-[14px] font-medium text-[#0b0d14] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] transition-colors duration-150 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] active:scale-[0.98] ${
                    disabled && 'opacity-40 cursor-not-allowed'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
