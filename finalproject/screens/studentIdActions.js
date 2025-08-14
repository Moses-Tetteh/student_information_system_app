import React, { createContext, useContext, useState } from 'react';

// Create a context
export const StudentIdContext = createContext();

// Create a provider component to wrap your entire application
export const StudentIdProvider = ({ children }) => {
  const [studentId, setStudentId] = useState('');

  return (
    <StudentIdContext.Provider value={{ studentId, setStudentId }}>
      {children}
    </StudentIdContext.Provider>
  );
};
