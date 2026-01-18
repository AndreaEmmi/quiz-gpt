import { useState } from 'react';

type NumberInputProps = {
    onValueChange: (value: number) => void;
    label?: string;
    placeholder?: string;
    min?: number;
    max?: number;
};

const NumberInput: React.FC<NumberInputProps> = ({
    onValueChange,
    label = 'Number of questions',
    placeholder = '5',
    min = 1,
    max = 10,
}) => {
    const [value, setValue] = useState<string>('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setValue(newValue);

        if (newValue && !isNaN(Number(newValue))) {
            onValueChange(Number(newValue));
        }
    };

    return (
        <div className="w-full">
            <label htmlFor="number-input" className="block text-sm font-medium text-gray-700 mb-1 text-center">
                {label}
            </label>
            <input
                type="number"
                id="number-input"
                value={value}
                onChange={handleChange}
                placeholder={placeholder}
                min={min}
                max={max}
                className="w-full px-4 py-2 rounded-full border-2 border-gray-200 focus:border-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-100 bg-white"
                aria-describedby="number-input-description"
            />
        </div>
    );
};

export default NumberInput;