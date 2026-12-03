import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export default forwardRef(function TextInput(
    { type = 'text', className = '', isFocused = false, ...props },
    ref,
) {
    const localRef = useRef(null);

    useImperativeHandle(ref, () => ({
        focus: () => localRef.current?.focus(),
    }));

    useEffect(() => {
        if (isFocused) {
            localRef.current?.focus();
        }
    }, [isFocused]);

    return (
        <input
            {...props}
            type={type}
            className={
                'h-10 rounded-lg border border-[#eef0f5]/[0.1] bg-[#07080d] px-3 text-[14px] text-[#eef0f5] placeholder-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-1 focus:ring-[#3b82f6] ' +
                className
            }
            ref={localRef}
        />
    );
});
