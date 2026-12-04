import { createContext, useContext, useReducer, useEffect } from 'react';

// 1. Create the Context
export const ReadingListContext = createContext();

// 2. Define the Reducer (the switch statement that handles state changes)
function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      // Prevent duplicates
      if (state.some((book) => book.id === action.payload.id)) {
        return state;
      }
      return [...state, action.payload];
    case 'REMOVE_BOOK':
      return state.filter((book) => book.id !== action.payload.id);
    case 'CLEAR_LIST':
      return [];
    default:
      return state;
  }
}

// 3. Create the Provider Component
export function ReadingListProvider({ children }) {
  // Initialize state from localStorage if it exists, otherwise empty array
  const savedList = localStorage.getItem('readingList');
  const initialState = savedList ? JSON.parse(savedList) : [];

  const [readingList, dispatch] = useReducer(readingListReducer, initialState);

  // Persist to localStorage whenever readingList changes
  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(readingList));
  }, [readingList]);

  return (
    <ReadingListContext.Provider value={{ readingList, dispatch }}>
      {children}
    </ReadingListContext.Provider>
  );
}

// 4. Custom hook for easy consumption
export function useReadingList() {
  const context = useContext(ReadingListContext);
  if (!context) {
    throw new Error('useReadingList must be used within a ReadingListProvider');
  }
  return context;
}