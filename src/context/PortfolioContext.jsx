import React, { createContext, useState, useContext } from 'react';

const PortfolioContext = createContext();

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState({
    clientName: 'Riya Sharma',
    netWorth: 1845000,
    assets: {
      equity: 1250000,
      debt: 450000,
      gold: 145000
    },
    liabilities: {
      creditCard: 12000
    },
    taxLiability: 114000,
    xirr: 14.2
  });

  return (
    <PortfolioContext.Provider value={{ portfolio, setPortfolio }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  return useContext(PortfolioContext);
}
