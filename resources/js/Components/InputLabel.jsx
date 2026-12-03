export default function InputLabel({
    value,
    className = '',
    children,
    ...props
}) {
    return (
        <label
            {...props}
            className={
                `block text-[13px] font-medium text-[#a3a9b8] ` +
                className
            }
        >
            {value ? value : children}
        </label>
    );
}
