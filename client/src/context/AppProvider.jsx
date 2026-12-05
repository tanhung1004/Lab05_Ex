import { createContext, useContext, useEffect, useReducer } from 'react';
import { appReducer, initialAppState } from '../reducers/appReducer.js';

export const AppStateContext = createContext(null);
export const AppDispatchContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialAppState);

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);

  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>
        {children}
      </AppDispatchContext.Provider>
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);

  if (context === null) {
    throw new Error('useAppState must be used inside an AppProvider.');
  }

  return context;
}

export function useAppDispatch() {
  const context = useContext(AppDispatchContext);

  if (context === null) {
    throw new Error('useAppDispatch must be used inside an AppProvider.');
  }

  return context;
}
