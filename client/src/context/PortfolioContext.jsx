import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'resume2portfolio_profile_v1';

const PortfolioContext = createContext(null);

function loadStoredState() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return { profile: null, meta: null };
    const parsed = JSON.parse(raw);
    return {
      profile: parsed?.profile || null,
      meta: parsed?.meta || null,
    };
  } catch {
    return { profile: null, meta: null };
  }
}

export function PortfolioProvider({ children }) {
  const [state, setState] = useState(loadStoredState);

  useEffect(() => {
    try {
      if (state.profile) {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } else {
        sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const setPortfolioData = (profile, meta = null) => {
    setState({ profile, meta });
  };

  const clearPortfolioData = () => {
    setState({ profile: null, meta: null });
  };

  return (
    <PortfolioContext.Provider
      value={{
        profile: state.profile,
        meta: state.meta,
        setPortfolioData,
        clearPortfolioData,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
