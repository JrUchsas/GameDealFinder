export default function DangerButton({
    className = '',
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            className={
                `inline-flex h-10 items-center justify-center rounded-lg border border-[#e5484d]/30 bg-[#e5484d]/15 px-4 text-[14px] font-medium text-[#fca5a5] transition-colors duration-150 hover:bg-[#e5484d]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5484d] active:scale-[0.98] ${
                    disabled && 'opacity-40 cursor-not-allowed'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
