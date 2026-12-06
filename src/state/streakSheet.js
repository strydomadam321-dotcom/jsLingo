import { createContext, useContext } from 'react';

// Anything with a streak number on it can open the streak popup: const openStreak = useStreakSheet(); openStreak().
// App.js provides the real one. Without a provider (the gallery) it does nothing.
export const StreakSheetContext = createContext(() => {});
export const useStreakSheet = () => useContext(StreakSheetContext);
