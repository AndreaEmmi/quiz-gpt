"use client"
import { HomePage } from "./pages/homepage";
import LoadingScreen from "./pages/loading_page";
import { QuizPage } from "./pages/quiz";
import { ResultsPage } from "./pages/result_page";
import { useQuizStore } from "./state/start_quiz";

const QuizApp: React.FC = () => {
    const { currentPage } = useQuizStore();

    switch (currentPage) {
        case 'home':
            return <HomePage />;
        case 'quiz':
            return <QuizPage />;
        case 'loading':
            return <LoadingScreen />;
        case 'results':
            return <ResultsPage />;

        default:
            return <HomePage />;
    }
};

export default QuizApp;