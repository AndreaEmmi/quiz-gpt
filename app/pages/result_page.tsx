import { useQuizStore } from "../state/start_quiz";

export const ResultsPage: React.FC = () => {
    const { questions, score, resetQuiz, retryQuiz } = useQuizStore();

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="max-w-2xl w-full">
                <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
                    <div className="mb-8">
                        <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h2 className="text-4xl font-bold text-gray-800 mb-2">Quiz Completed!</h2>
                        <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 mb-4">
                            {score}/{questions.length}
                        </div>
                        <p className="text-xl text-gray-600 mb-8">
                            {score === questions.length ? "Perfect! You answered all the questions correctly! 🎉" :
                                score >= questions.length * 0.8 ? "Great job! You did very well! 👏" :
                                    score >= questions.length * 0.6 ? "Good result! Keep it up! 👍" :
                                        "Not bad! Try again to improve! 💪"}
                        </p>
                        <div className="flex gap-4 justify-center">
                            <button
                                onClick={retryQuiz}
                                className="cursor-pointer bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-2xl font-semibold hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                            >
                                New questions
                            </button>
                            <button
                                onClick={resetQuiz}
                                className="cursor-pointer bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-2xl font-semibold hover:from-purple-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                            >
                                New Quiz
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};