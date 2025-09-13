import React, { useState } from 'react';
import { Brain, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { examQuestions } from '../data/examQuestions';

const ExamPreparation: React.FC = () => {
  const [currentUnit, setCurrentUnit] = useState(1);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestions = examQuestions.filter(q => q.unit === currentUnit);

  const handleAnswerSelect = (questionId: number, answer: string) => {
    if (!showResults) {
      setSelectedAnswers(prev => ({
        ...prev,
        [questionId]: answer
      }));
    }
  };

  const submitAnswers = () => {
    let correctAnswers = 0;
    currentQuestions.forEach(question => {
      if (selectedAnswers[question.id] === question.correctAnswer) {
        correctAnswers++;
      }
    });
    setScore((correctAnswers / currentQuestions.length) * 100);
    setShowResults(true);
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setShowResults(false);
    setScore(0);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Brain className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Exam Preparation</h1>
        <p className="text-slate-600">Test your knowledge with comprehensive practice questions</p>
      </div>

      <div className="mb-8">
        <div className="flex flex-wrap gap-2 justify-center">
          {[1, 2, 3, 4, 5].map(unit => (
            <button
              key={unit}
              onClick={() => {
                setCurrentUnit(unit);
                resetQuiz();
              }}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentUnit === unit
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              Unit {unit}
            </button>
          ))}
        </div>
      </div>

      {showResults && (
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Quiz Results</h2>
            <div className={`text-4xl font-bold mb-4 ${getScoreColor(score)}`}>
              {score.toFixed(1)}%
            </div>
            <p className="text-slate-600 mb-4">
              You got {currentQuestions.filter(q => selectedAnswers[q.id] === q.correctAnswer).length} out of {currentQuestions.length} questions correct
            </p>
            <button
              onClick={resetQuiz}
              className="flex items-center space-x-2 mx-auto px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Try Again</span>
            </button>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {currentQuestions.map((question, index) => {
          const isCorrect = showResults && selectedAnswers[question.id] === question.correctAnswer;
          const isIncorrect = showResults && selectedAnswers[question.id] && selectedAnswers[question.id] !== question.correctAnswer;

          return (
            <div key={question.id} className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-purple-600 font-semibold">{index + 1}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-800 mb-4">{question.question}</h3>
                  
                  <div className="space-y-3">
                    {question.options.map((option, optionIndex) => {
                      const optionLetter = String.fromCharCode(65 + optionIndex);
                      const isSelected = selectedAnswers[question.id] === optionLetter;
                      const isCorrectOption = showResults && optionLetter === question.correctAnswer;
                      const isWrongSelection = showResults && isSelected && optionLetter !== question.correctAnswer;

                      return (
                        <button
                          key={optionIndex}
                          onClick={() => handleAnswerSelect(question.id, optionLetter)}
                          className={`w-full p-4 text-left rounded-lg border-2 transition-colors flex items-center space-x-3 ${
                            isCorrectOption
                              ? 'border-green-500 bg-green-50'
                              : isWrongSelection
                              ? 'border-red-500 bg-red-50'
                              : isSelected
                              ? 'border-purple-500 bg-purple-50'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                          disabled={showResults}
                        >
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                            isCorrectOption
                              ? 'border-green-500 bg-green-500'
                              : isWrongSelection
                              ? 'border-red-500 bg-red-500'
                              : isSelected
                              ? 'border-purple-500 bg-purple-500'
                              : 'border-slate-300'
                          }`}>
                            {isCorrectOption && <CheckCircle className="w-4 h-4 text-white" />}
                            {isWrongSelection && <XCircle className="w-4 h-4 text-white" />}
                            {!showResults && isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                            {!showResults && !isSelected && <span className="text-slate-500 text-sm font-medium">{optionLetter}</span>}
                          </div>
                          <span className={`${
                            isCorrectOption ? 'text-green-800' : isWrongSelection ? 'text-red-800' : 'text-slate-700'
                          }`}>
                            {option}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {showResults && (
                    <div className="mt-4 p-4 bg-slate-50 rounded-lg">
                      <h4 className="font-semibold text-slate-800 mb-2">Explanation:</h4>
                      <p className="text-slate-700">{question.explanation}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {!showResults && (
        <div className="text-center mt-8">
          <button
            onClick={submitAnswers}
            className="px-8 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
            disabled={Object.keys(selectedAnswers).length !== currentQuestions.length}
          >
            Submit Answers
          </button>
        </div>
      )}
    </div>
  );
};

export default ExamPreparation;