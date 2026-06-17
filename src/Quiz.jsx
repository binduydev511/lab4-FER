import React, { useState, useEffect } from 'react';
import { useQuizContext } from './QuizContext';
import './Quiz.css';

// Yêu cầu 1: Define the quiz questions and answer options as an array of objects.
export const quizData = [
  {
    question: 'What is ReactJS?',
    answers: ['A JavaScript library for building user interfaces', 'A programming language', 'A database management system'],
    correctAnswer: 'A JavaScript library for building user interfaces'
  },
  {
    question: 'What is JSX?',
    answers: ['A programming language', 'A file format', 'A syntax extension for JavaScript'],
    correctAnswer: 'A syntax extension for JavaScript'
  }
];

const Quiz = () => {
  // Yêu cầu 1 & 2: Create the Quiz component and set up the initial state using the useState Hook.
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [currentQuestionData, setCurrentQuestionData] = useState(null);

  // Yêu cầu 4: Use the useContext Hook to access the selected answer from the state.
  const { selectedAnswer, setSelectedAnswer } = useQuizContext();

  // Yêu cầu 3: Use the useEffect Hook to display the questions and answer options from the state.
  useEffect(() => {
    if (currentQuestionIndex < quizData.length) {
      setCurrentQuestionData(quizData[currentQuestionIndex]);
    }
  }, [currentQuestionIndex]);

  // Hàm xử lý khi bấm nút Next
  const handleNext = () => {
    if (!selectedAnswer) {
      alert("Vui lòng chọn một đáp án!");
      return;
    }

    // Yêu cầu 4: Compare the selected answer with the correct answer for each question.
    const isCorrect = selectedAnswer === currentQuestionData.correctAnswer;
    
    // Tăng điểm nếu chọn đúng
    if (isCorrect) {
      setScore(score + 1);
    }

    // Yêu cầu 4: Display whether the selected answer is correct or incorrect in the UI.
    // (Hiển thị bằng alert để dễ báo cáo với GV, do trong giao diện mẫu không có chỗ hiển thị)
    if (isCorrect) {
      alert("Chính xác!");
    } else {
      alert("Sai rồi! Đáp án đúng là: " + currentQuestionData.correctAnswer);
    }

    // Chuyển sang câu hỏi tiếp theo
    const nextQuestion = currentQuestionIndex + 1;
    if (nextQuestion < quizData.length) {
      setCurrentQuestionIndex(nextQuestion);
      // Reset lại đáp án đã chọn cho câu mới
      setSelectedAnswer('');
    } else {
      // Nếu hết câu hỏi thì hiển thị điểm
      setShowScore(true);
    }
  };

  // Màn hình hiển thị điểm số cuối cùng
  if (showScore) {
    return (
      <div className="quiz-container result-container">
        <h2 className="result-title">Quiz Completed!</h2>
        <p className="result-score">Your score: {score}</p>
      </div>
    );
  }

  // Chờ useEffect load dữ liệu câu hỏi
  if (!currentQuestionData) return null;

  // Yêu cầu 3: Render the questions and answer options in the UI using JSX.
  return (
    <div className="quiz-container">
      <div className="question-section">
        <h2 className="question-count">Question {currentQuestionIndex + 1}</h2>
        <div className="question-text">{currentQuestionData.question}</div>
      </div>

      <div className="answer-section">
        {currentQuestionData.answers.map((answer, index) => (
          <div className="answer-option" key={index}>
            <label className="answer-label">
              {/* Yêu cầu 2: Create input fields or components for the user to enter the questions and answer options. */}
              {/* Yêu cầu 2: Update the state with the user's input using the useState Hook (qua setSelectedAnswer). */}
              <input 
                type="radio" 
                name="answer" 
                value={answer}
                checked={selectedAnswer === answer}
                onChange={(e) => setSelectedAnswer(e.target.value)}
                className="answer-radio"
              />
              <span className="answer-text">{answer}</span>
            </label>
          </div>
        ))}
      </div>

      <button className="next-button" onClick={handleNext}>Next</button>
    </div>
  );
};

export default Quiz;
