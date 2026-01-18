import { useState } from "react";
import LanguageSelector from "../components/LanguageSelector";
import { useQuizStore } from "../state/start_quiz";
import NumberInput from "../components/NumberInput";
import { ArrowRight } from "lucide-react";

export const HomePage: React.FC = () => {
    const { searchInput, setSearchInput, startQuiz } = useQuizStore();
    const [language, setLanguage] = useState("english")
    const [questNumbers, setQuestNumbers] = useState(5)

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchInput.trim()) {
            startQuiz(`Lingua da usare: ${language}, Numero di domande da generare: ${questNumbers}, Argomento: ${searchInput.trim()}`);
        }
    };

    const popularTopics = [
        { name: 'Test Your History Knowledge', emoji: '📚', color: 'from-amber-300 to-orange-300', questions: 8 },
        { name: 'Fun & Fascinating Science Facts', emoji: '🧪', color: 'from-green-300 to-emerald-300', questions: 6 },
        { name: 'World Geography Challenge', emoji: '🌍', color: 'from-blue-300 to-cyan-300', questions: 7 },
        { name: 'Ultimate Sports Trivia Quiz', emoji: '⚽', color: 'from-red-300 to-pink-300', questions: 5 },
        { name: 'Are You Financially Savvy?', emoji: '💰', color: 'from-yellow-300 to-yellow-300', questions: 10 },
    ];


    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="max-w-4xl w-full">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r  from-purple-600 to-blue-600 mb-6">
                        QuizGPT
                    </h1>
                    <p className="md:text-lg text-gray-500">Put your knowledge to the test with personalized AI quizzes.</p>
                </div>

                <div className="mb-12 flex flex-col justify-center items-center">
                    <form onSubmit={handleSearch} className="max-md:relative w-full max-w-4xl mx-auto flex flex-row items-center">
                        <div className="max-md:relative w-full">
                            <input
                                type="text"
                                value={searchInput}
                                onSubmit={handleSearch}
                                onChange={(e) => setSearchInput(e.target.value)}
                                className="w-full  py-5 px-6 md:px-10 pb-6 text-xl rounded-full border-2 border-gray-200 focus:border-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-100 bg-white resize-none transition-all duration-200 overflow-hidden"
                                placeholder="Enter the topic of the quiz..."
                            />



                        </div>
                        <button
                            type="submit"
                            className="max-md:right-2 max-md:absolute cursor-pointer ml-3 h-fit bg-gradient-to-r from-purple-500 to-blue-500 text-white px-5 py-5 my-1.5  rounded-full font-semibold hover:from-purple-600 hover:to-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                        >
                            <ArrowRight />
                        </button>
                    </form>

                    <div className="flex flex-row space-x-8 mt-5">
                        <LanguageSelector onSelect={(language) => setLanguage(language.name)} />
                        <NumberInput onValueChange={(val) => setQuestNumbers(val)} />
                    </div>
                </div>

                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-8">Choose a popular category</h2>
                    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-6">
                        {popularTopics.map((topic, index) => (
                            <button
                                key={index}
                                onClick={() => startQuiz(topic.name)}
                                className="flex flex-col bg-white rounded-3xl shadow-lg hover:shadow-xl transform hover:scale-100 transition-all duration-200 p-2 group cursor-pointer"
                            >
                                <div className={`w-full h-15 bg-gradient-to-r ${topic.color} rounded-2xl flex items-center justify-center mx-auto group-hover:scale-101 transition-transform duration-200`}>
                                    <span className="text-2xl">{topic.emoji}</span>
                                </div>
                                <div className="flex flex-1 flex-col items-center justify-center">
                                    <h3 className=" my-4 mx-2 font-bold text-gray-800">{topic.name}</h3>
                                    <p className="text-gray-600 text-sm text-center mb-2">
                                        {topic.questions} questions
                                    </p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};