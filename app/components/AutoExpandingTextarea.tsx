import { useEffect, useRef, ChangeEvent } from 'react';

interface TextAreaProps {
    placeholder: string;
    value: string;
    onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
    onSubmit: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
}

function AutoExpandingTextarea({ placeholder, value, onChange, onSubmit }: TextAreaProps) {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const adjustHeight = (): void => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto';
            textarea.style.height = `${textarea.scrollHeight}px`;
        }
    };

    useEffect(() => {
        adjustHeight();
    }, [value]);

    const handleChange = (e: ChangeEvent<HTMLTextAreaElement>): void => {
        onChange(e);
        adjustHeight();
    };

    return (
        <textarea
            ref={textareaRef}
            rows={1}
            className="w-full  py-5 px-10 pb-6 text-xl rounded-full border-2 border-gray-200 focus:border-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-100 bg-white resize-none transition-all duration-200 overflow-hidden"
            placeholder={placeholder}
            value={value}
            onSubmit={onSubmit}
            onChange={handleChange}
        />
    );
}

export default AutoExpandingTextarea;