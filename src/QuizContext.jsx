import React, { createContext, useState, useContext } from 'react';

// Tạo Context để lưu trữ và chia sẻ state (đáp án đã chọn) giữa các component
const QuizContext = createContext();

// Custom hook để sử dụng QuizContext dễ dàng hơn (Yêu cầu 4)
export const useQuizContext = () => useContext(QuizContext);

// Provider Component bao bọc ứng dụng để cung cấp state
export const QuizProvider = ({ children }) => {
  // State lưu trữ đáp án mà người dùng đang chọn
  const [selectedAnswer, setSelectedAnswer] = useState('');

  return (
    <QuizContext.Provider value={{ selectedAnswer, setSelectedAnswer }}>
      {children}
    </QuizContext.Provider>
  );
};
