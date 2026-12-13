import React, { createContext, useContext } from 'react';
import { CurrencyType, CountryType } from '../types';

interface CurrencyContextType {
  currency: CurrencyType;
  country: CountryType;
  setRegion: (country: CountryType) => void;
  formatPrice: (amountINR: number, amountAED?: number) => string;
  getPrice: (amountINR: number, amountAED?: number) => number;
  symbol: string;
  isRegionModalOpen: boolean;
  setIsRegionModalOpen: (open: boolean) => void;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

const INR_PER_AED = 22.5;

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const country: CountryType = 'UAE';
  const currency: CurrencyType = 'AED';
  const symbol = 'AED ';
  const isRegionModalOpen = false;

  const setRegion = () => {};
  const setIsRegionModalOpen = () => {};

  const getPrice = (amountINR: number, amountAED?: number): number => {
    return amountAED || Math.round(amountINR / INR_PER_AED);
  };

  const formatPrice = (amountINR: number, amountAED?: number): string => {
    const val = getPrice(amountINR, amountAED);
    return `${symbol}${val.toLocaleString('en-US')}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        country,
        setRegion,
        formatPrice,
        getPrice,
        symbol,
        isRegionModalOpen,
        setIsRegionModalOpen
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error('useCurrency must be used within CurrencyProvider');
  return context;
};
