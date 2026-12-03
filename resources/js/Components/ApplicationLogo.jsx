export default function ApplicationLogo({ className = 'h-[18px] w-[18px]', ...props }) {
    return (
        <svg
            {...props}
            className={`${className} shrink-0 text-[#eef0f5]`}
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M3.5 5.5A2 2 0 0 1 5.5 3.5h5.172a2 2 0 0 1 1.414.586l4.328 4.328a2 2 0 0 1 0 2.828l-5.172 5.172a2 2 0 0 1-2.828 0L4.086 12.086A2 2 0 0 1 3.5 10.672V5.5Z"
                stroke="currentColor"
                strokeWidth="1.5"
            />
            <circle cx="7.5" cy="7.5" r="1.25" fill="#3b82f6" />
        </svg>
    );
}
