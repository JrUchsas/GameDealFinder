export default function SecondaryButton({
    type = 'button',
    className = '',
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            type={type}
            className={
                `inline-flex h-10 items-center justify-center rounded-lg border border-[#eef0f5]/[0.1] bg-[#1a1e28] px-4 text-[14px] font-medium text-[#eef0f5] transition-colors duration-150 hover:bg-[#232836] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] active:scale-[0.98] ${
                    disabled && 'opacity-40 cursor-not-allowed'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
