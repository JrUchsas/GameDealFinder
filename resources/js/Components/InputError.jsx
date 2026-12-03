export default function InputError({ message, className = '', ...props }) {
    return message ? (
        <p
            {...props}
            className={'text-[13px] text-[#e5484d] ' + className}
        >
            {message}
        </p>
    ) : null;
}
