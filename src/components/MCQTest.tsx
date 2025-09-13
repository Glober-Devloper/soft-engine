import React, { useState, useEffect } from 'react';
import { Award, Clock, RotateCcw, CheckCircle } from 'lucide-react';
import { mcqQuestions } from '../data/mcqQuestions';

const MCQTest: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>(new Array(mcqQuestions.length).fill(''));
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (!isSubmitted && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isSubmitted) {
      handleSubmitTest();
    }
  }, [timeLeft, isSubmitted]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (answer: string) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answer;
    setSelectedAnswers(newAnswers);
  };

  const handleSubmitTest = () => {
    let correctCount = 0;
    mcqQuestions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correctCount++;
      }
    });
    setScore((correctCount / mcqQuestions.length) * 100);
    setIsSubmitted(true);
  };

  const resetTest = () => {
    setCurrentQuestion(0);
    setSelectedAnswers(new Array(mcqQuestions.length).fill(''));
    setTimeLeft(3600);
    setIsSubmitted(false);
    setScore(0);
  };

  const getScoreGrade = (score: number) => {
    if (score >= 90) return { grade: 'A+', color: 'text-green-600' };
    if (score >= 80) return { grade: 'A', color: 'text-green-600' };
    if (score >= 70) return { grade: 'B+', color: 'text-blue-600' };
    if (score >= 60) return { grade: 'B', color: 'text-blue-600' };
    if (score >= 50) return { grade: 'C', color: 'text-yellow-600' };
    return { grade: 'F', color: 'text-red-600' };
  };

  if (isSubmitted) {
    const { grade, color } = getScoreGrade(score);
    const correctAnswers = mcqQuestions.filter((q, index) => selectedAnswers[index] === q.correctAnswer).length;

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Award className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="text-3xl font-bold text-slate-800 mb-4">Test Completed!</h1>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-slate-50 p-6 rounded-xl">
              <div className={`text-3xl font-bold mb-2 ${color}`}>{score.toFixed(1)}%</div>
              <div className="text-slate-600">Final Score</div>
            </div>
            <div className="bg-slate-50 p-6 rounded-xl">
              <div className={`text-3xl font-bold mb-2 ${color}`}>{grade}</div>
              <div className="text-slate-600">Grade</div>
            </div>
            <div className="bg-slate-50 p-6 rounded-xl">
              <div className="text-3xl font-bold text-blue-600 mb-2">{correctAnswers}/{mcqQuestions.length}</div>
              <div className="text-slate-600">Correct</div>
            </div>
          </div>

          <div className="space-y-6 mb-8 text-left">
            <h2 className="text-2xl font-bold text-slate-800 text-center mb-4">Detailed Results</h2>
            {mcqQuestions.map((question, index) => {
              const isCorrect = selectedAnswers[index] === question.correctAnswer;
              const userAnswer = selectedAnswers[index];
              
              return (
                <div key={index} className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3 mb-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      isCorrect ? 'bg-green-500' : 'bg-red-500'
                    }`}>
                      {isCorrect ? (
                        <CheckCircle className="w-4 h-4 text-white" />
                      ) : (
                        <span className="text-white text-sm">✗</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-800 mb-2">
                        Question {index + 1}: {question.question}
                      </h3>
                      <div className="text-sm space-y-1">
                        <div className="flex space-x-4">
                          <span className="text-slate-600">Your answer:</span>
                          <span className={isCorrect ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                            {userAnswer || 'Not answered'}
                          </span>
                        </div>
                        {!isCorrect && (
                          <div className="flex space-x-4">
                            <span className="text-slate-600">Correct answer:</span>
                            <span className="text-green-600 font-medium">{question.correctAnswer}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={resetTest}
            className="flex items-center space-x-2 mx-auto px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Retake Test</span>
          </button>
        </div>
      </div>
    );
  }

  const currentQ = mcqQuestions[currentQuestion];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-slate-800">MCQ Test - Software Engineering</h1>
          <div className="flex items-center space-x-2 text-red-600">
            <Clock className="w-5 h-5" />
            <span className="font-mono text-lg">{formatTime(timeLeft)}</span>
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-slate-600">
            Question {currentQuestion + 1} of {mcqQuestions.length}
          </span>
          <div className="w-64 bg-slate-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / mcqQuestions.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
        <h2 className="text-xl font-semibold text-slate-800 mb-6">{currentQ.question}</h2>
        
        <div className="space-y-3">
          {currentQ.options.map((option, index) => {
            const optionLetter = String.fromCharCode(65 + index);
            const isSelected = selectedAnswers[currentQuestion] === optionLetter;
            
            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(optionLetter)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-colors flex items-center space-x-3 ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  isSelected
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-slate-300'
                }`}>
                  {isSelected ? (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  ) : (
                    <span className="text-slate-500 text-sm font-medium">{optionLetter}</span>
                  )}
                </div>
                <span className="text-slate-700">{option}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between items-center">
        <button
          onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
          disabled={currentQuestion === 0}
          className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        
        <div className="text-center">
          <div className="text-sm text-slate-600 mb-2">
            Answered: {selectedAnswers.filter(a => a !== '').length}/{mcqQuestions.length}
          </div>
          {selectedAnswers.filter(a => a !== '').length === mcqQuestions.length && (
            <button
              onClick={handleSubmitTest}
              className="px-8 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Submit Test
            </button>
          )}
        </div>

        {currentQuestion < mcqQuestions.length - 1 ? (
          <button
            onClick={() => setCurrentQuestion(Math.min(mcqQuestions.length - 1, currentQuestion + 1))}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Next
          </button>
        ) : (
          <div className="w-20"></div>
        )}
      </div>

      <div className="mt-6 grid grid-cols-10 gap-2">
        {mcqQuestions.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentQuestion(index)}
            className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
              currentQuestion === index
                ? 'bg-blue-600 text-white'
                : selectedAnswers[index]
                ? 'bg-green-100 text-green-700 border border-green-300'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MCQTest;