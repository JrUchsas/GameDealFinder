export default function Checkbox({ className = '', ...props }) {
    return (
        <input
            {...props}
            type="checkbox"
            className={
                'h-4 w-4 rounded border-[#eef0f5]/[0.2] bg-[#07080d] text-[#3b82f6] focus:ring-[#3b82f6] focus:ring-offset-0 ' +
                className
            }
        />
    );
}
