'use client';

import { useState, useEffect } from 'react';
import { ExchangeRates, ExchangeRatesResponse } from '@/types';

/**
 * Custom hook for fetching exchange rates from API
 */
export function useExchangeRates() {
  const [rates, setRates] = useState<ExchangeRates | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchRates() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('/api/rates');

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: ExchangeRatesResponse = await response.json();

        if (isMounted) {
          if (data.success) {
            setRates(data.rates);
          } else {
            setError(data.error || 'Failed to fetch exchange rates');
          }
        }
      } catch (err) {
        if (isMounted) {
          const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
          setError(errorMessage);
          console.error('Error fetching exchange rates:', err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchRates();

    return () => {
      isMounted = false;
    };
  }, []);

  return { rates, loading, error };
}
