import { create } from 'zustand'
import { fetchQuiz } from '../server';


interface QuizState {
    currentPage: 'home' | 'quiz' | 'results' | 'loading';

    quizTopic: string;
    questions: Question[];
    currentQuestion: number;
    score: number;
    selectedAnswer: number | null;
    answered: boolean;

    searchInput: string;

    setSearchInput: (input: string) => void;
    startQuiz: (topic: string) => void;
    selectAnswer: (answer: number) => void;
    nextQuestion: () => void;
    resetQuiz: () => void;
    retryQuiz: () => void;
}


export const useQuizStore = create<QuizState>((set, get) => ({
    currentPage: 'home',
    quizTopic: '',
    questions: [],
    currentQuestion: 0,
    score: 0,
    selectedAnswer: null,
    answered: false,
    searchInput: '',

    setSearchInput: (input: string) => set({ searchInput: input }),

    startQuiz: async (topic: string) => {
        set({
            currentPage: 'loading',

        });
        const getQuizQuestions = async (topic: string): Promise<Question[]> => {

            const questions = await fetchQuiz(topic);
            return questions;

        };

        const questions = await getQuizQuestions(topic);
        set({
            currentPage: 'quiz',
            quizTopic: topic,
            questions,
            currentQuestion: 0,
            score: 0,
            selectedAnswer: null,
            answered: false
        });
    },

    selectAnswer: (answer: number) => {
        const { questions, currentQuestion, score, answered } = get();
        if (answered) return;

        const isCorrect = answer === questions[currentQuestion].correctAnswer;
        set({
            selectedAnswer: answer,
            answered: true,
            score: isCorrect ? score + 1 : score
        });
    },

    nextQuestion: () => {
        const { currentQuestion, questions } = get();
        if (currentQuestion < questions.length - 1) {
            set({
                currentQuestion: currentQuestion + 1,
                selectedAnswer: null,
                answered: false
            });
        } else {
            set({ currentPage: 'results' });
        }
    },

    resetQuiz: () => set({
        currentPage: 'home',
        quizTopic: '',
        questions: [],
        currentQuestion: 0,
        score: 0,
        selectedAnswer: null,
        answered: false,
        searchInput: ''
    }),

    retryQuiz: () => {
        const { quizTopic } = get();
        get().startQuiz(quizTopic);
    }
}));