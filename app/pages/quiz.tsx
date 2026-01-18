import { useQuizStore } from "../state/start_quiz";

export const QuizPage: React.FC = () => {
    const {
        questions,
        currentQuestion,
        score,
        selectedAnswer,
        answered,
        selectAnswer,
        nextQuestion
    } = useQuizStore();

    const getOptionStyle = (optionIndex: number) => {
        if (!answered) {
            return "bg-white hover:bg-blue-50 hover:border-blue-300 hover:shadow-md transform hover:scale-105 transition-all duration-200";
        }

        if (optionIndex === questions[currentQuestion].correctAnswer) {
            return "bg-green-100 border-green-400 text-green-800";
        }

        if (optionIndex === selectedAnswer && optionIndex !== questions[currentQuestion].correctAnswer) {
            return "bg-red-100 border-red-400 text-red-800";
        }

        return "bg-gray-100 border-gray-300 text-gray-600";
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="max-w-4xl w-full">
                <div className="text-center mb-6">
                    <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 mb-2">
                        QuizGPT
                    </h1>

                </div>
                <div className="flex justify-center mb-8">
                    <div className=" rounded-2xl  px-6 py-3">
                        <div className="flex items-center space-x-4">
                            <div className="text-sm font-medium text-gray-500">QUESTION</div>
                            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                                {currentQuestion + 1}/{questions.length}
                            </div>
                        </div>
                        <div className="mt-2 bg-gray-200 rounded-full h-2">
                            <div
                                className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-800 leading-relaxed">
                            {questions[currentQuestion].question}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                        {questions[currentQuestion].options.map((option, index) => (
                            <button
                                key={index}
                                onClick={() => selectAnswer(index)}
                                disabled={answered}
                                className={`p-6 rounded-2xl border-2 text-left font-semibold text-lg transition-all duration-200 ${getOptionStyle(index)} ${answered ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                            >
                                <div className="flex items-center">
                                    <span className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white flex items-center justify-center font-bold mr-4 text-sm">
                                        {String.fromCharCode(65 + index)}
                                    </span>
                                    {option}
                                </div>
                            </button>
                        ))}
                    </div>

                    {answered && (
                        <div className="text-center">
                            <button
                                onClick={nextQuestion}
                                className="cursor-pointer bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:from-purple-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                            >
                                {currentQuestion === questions.length - 1 ? 'See Results' : 'Next Question'}
                            </button>
                        </div>
                    )}
                </div>

                <div className="text-center">
                    <div className="inline-flex items-center bg-white rounded-2xl shadow-lg px-6 py-3">
                        <svg className="w-6 h-6 text-yellow-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-lg font-bold text-gray-700">Score: {score}/{currentQuestion + (answered ? 1 : 0)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};