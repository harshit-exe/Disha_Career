"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Loader } from "lucide-react";
import TopicInput from "@/components/MockTest/TopicInput";
import QuizQuestion from "@/components/MockTest/QuizQuestion";
import QuizResults from "@/components/MockTest/QuizResults";
import { useGroqAI } from "@/components/MockTest/useGroqAI";
import CareerPathVisualizer from "@/components/MockTest/CareerPathVisualizer";
import TopicSelector from "@/components/MockTest/TopicSelector";

export default function CareerDevelopmentHub() {
  const [currentTopic, setCurrentTopic] = useState("");
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [careerPath, setCareerPath] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const { generateQuestions, generateCareerPath, error } = useGroqAI();

  const handleTopicSubmit = async (topic) => {
    setCurrentTopic(topic);
    setIsLoading(true);
    try {
      const [newQuestions, path] = await Promise.all([
        generateQuestions(topic),
        generateCareerPath(topic),
      ]);
      setQuestions(newQuestions);
      setCareerPath(path);
      setQuizStarted(true);
    } catch (error) {
      console.error("Error starting quiz:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswer = (answer) => {
    const newAnswers = [...userAnswers, answer];
    setUserAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const restartQuiz = () => {
    setCurrentTopic("");
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setQuizCompleted(false);
    setQuizStarted(false);
    setCareerPath([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#141629] to-[#1e2139] relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-72 h-72 bg-[#B482FF]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#926AE4]/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-[#B482FF]/3 rounded-full blur-3xl"></div>
      </div>
      <div className="relative z-10 min-h-screen text-white p-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 animate-fadeIn">
            <span className="text-[#926AE4] drop-shadow-lg">CAREER</span>
            <span className="text-white"> DEVELOPMENT</span>
            <br />
            <span className="bg-gradient-to-r from-[#B482FF] to-[#926AE4] bg-clip-text text-transparent">
              HUB
            </span>
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Test your knowledge and discover personalized career paths with our AI-powered assessment platform
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {!quizStarted && <TopicSelector onTopicSubmit={handleTopicSubmit} />}
          {isLoading && (
            <div className="flex justify-center items-center h-64">
              <Loader className="w-12 h-12 animate-spin text-[#926AE4]" />
            </div>
          )}
          {error && (
            <div className="bg-red-500 text-white p-4 rounded-lg text-center">
              {error}
            </div>
          )}
          {quizStarted && !quizCompleted && questions.length > 0 && (
            <>
              <QuizQuestion
                question={questions[currentQuestionIndex]}
                onAnswer={handleAnswer}
                progress={(currentQuestionIndex + 1) / questions.length}
              />
              <CareerPathVisualizer topic={currentTopic} skills={careerPath} />
            </>
          )}
          {quizCompleted && (
            <>
              <QuizResults
                topic={currentTopic}
                questions={questions}
                userAnswers={userAnswers}
                onRestart={restartQuiz}
              />
              <CareerPathVisualizer topic={currentTopic} skills={careerPath} />
            </>
          )}
        </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
