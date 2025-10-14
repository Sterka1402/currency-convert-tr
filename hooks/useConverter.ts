'use client';

import { useState, useEffect, useCallback } from 'react';
import { CurrencyCode, ConversionResult, ExchangeRates } from '@/types';
import { convertCurrency, isValidAmount } from '@/utils/currency';
import { saveConversionToHistory } from '@/utils/storage';

interface UseConverterProps {
  rates: ExchangeRates | null;
  initialAmount?: number;
  initialFromCurrency?: CurrencyCode;
  initialToCurrency?: CurrencyCode;
}

/**
 * Custom hook for currency conversion logic
 */
export function useConverter({
  rates,
  initialAmount = 1,
  initialFromCurrency = 'USD',
  initialToCurrency = 'EUR',
}: UseConverterProps) {
  const [amount, setAmount] = useState<number>(initialAmount);
  const [fromCurrency, setFromCurrency] = useState<CurrencyCode>(initialFromCurrency);
  const [toCurrency, setToCurrency] = useState<CurrencyCode>(initialToCurrency);
  const [result, setResult] = useState<ConversionResult | null>(null);

  /**
   * Calculate conversion result
   */
  const calculateConversion = useCallback(() => {
    if (!rates || !isValidAmount(amount)) {
      setResult(null);
      return;
    }

    const fromRate = rates[fromCurrency] || 1;
    const toRate = rates[toCurrency] || 1;

    const convertedAmount = convertCurrency(amount, fromRate, toRate);
    const exchangeRate = toRate / fromRate;

    const conversionResult: ConversionResult = {
      convertedAmount,
      exchangeRate,
      fromCurrency,
      toCurrency,
      amount,
    };

    setResult(conversionResult);

    // Save to history
    try {
      saveConversionToHistory({
        id: `${Date.now()}-${Math.random()}`,
        amount,
        fromCurrency,
        toCurrency,
        result: convertedAmount,
        rate: exchangeRate,
        timestamp: Date.now(),
      });
    } catch (error) {
      console.error('Error saving to history:', error);
    }
  }, [rates, amount, fromCurrency, toCurrency]);

  /**
   * Effect to recalculate on changes
   */
  useEffect(() => {
    calculateConversion();
  }, [calculateConversion]);

  /**
   * Swap currencies
   */
  const swapCurrencies = useCallback(() => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  }, [fromCurrency, toCurrency]);

  /**
   * Update amount
   */
  const updateAmount = useCallback((newAmount: number) => {
    setAmount(newAmount);
  }, []);

  /**
   * Update from currency
   */
  const updateFromCurrency = useCallback((currency: CurrencyCode) => {
    setFromCurrency(currency);
  }, []);

  /**
   * Update to currency
   */
  const updateToCurrency = useCallback((currency: CurrencyCode) => {
    setToCurrency(currency);
  }, []);

  return {
    amount,
    fromCurrency,
    toCurrency,
    result,
    updateAmount,
    updateFromCurrency,
    updateToCurrency,
    swapCurrencies,
  };
}
