import { useState } from 'react';

type Language = {
    code: string;
    name: string;
    flag: string;
};

type LanguageSelectorProps = {
    onSelect: (language: Language) => void;
};

const languages: Language[] = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
];

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onSelect }) => {
    const [selectedLanguage, setSelectedLanguage] = useState<Language>(languages[0]);

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selected = languages.find(lang => lang.code === e.target.value);
        if (selected) {
            setSelectedLanguage(selected);
            onSelect(selected);
        }
    };

    return (
        <div className="w-full">
            <label htmlFor="language-selector" className="block text-sm font-medium text-gray-700 mb-1 text-center">
                Select language
            </label>
            <div className="relative">
                <select
                    id="language-selector"
                    value={selectedLanguage.code}
                    onChange={handleChange}
                    className="block w-full pl-7 pr-10 py-2 text-base border-2 border-gray-200 focus:border-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-100 bg-white rounded-full appearance-none"
                    aria-label="Select language"
                >
                    {languages.map((language) => (
                        <option key={language.code} value={language.code}>
                            {language.flag} {language.name}
                        </option>
                    ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 pr-5 text-gray-700">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default LanguageSelector;