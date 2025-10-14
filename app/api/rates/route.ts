import { NextRequest, NextResponse } from 'next/server';
import { ExchangeRatesResponse } from '@/types';

// Cache duration: 1 hour
export const revalidate = 3600;

/**
 * Mock exchange rates for fallback
 */
const MOCK_RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 149.50,
  CAD: 1.36,
  AUD: 1.53,
  CHF: 0.88,
  CNY: 7.24,
  INR: 83.12,
  MXN: 17.15,
};

/**
 * API sources with fallback strategy
 */
const API_SOURCES = [
  {
    name: 'Frankfurter',
    url: 'https://api.frankfurter.app/latest?from=USD',
    transform: (data: any) => data.rates,
  },
  {
    name: 'ExchangeRate-API',
    url: 'https://api.exchangerate-api.com/v4/latest/USD',
    transform: (data: any) => data.rates,
  },
];

/**
 * Fetch exchange rates with timeout
 */
async function fetchWithTimeout(url: string, timeout = 10000): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Currency-Converter-App/1.0',
      },
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}

/**
 * Try to fetch rates from API sources with fallback
 */
async function fetchExchangeRates(): Promise<ExchangeRatesResponse> {
  // Try each API source
  for (const source of API_SOURCES) {
    try {
      console.log(`Attempting to fetch rates from ${source.name}...`);
      const response = await fetchWithTimeout(source.url);

      if (!response.ok) {
        console.warn(`${source.name} returned status ${response.status}`);
        continue;
      }

      const data = await response.json();
      const rates = source.transform(data);

      // Ensure USD is always 1
      const normalizedRates = {
        USD: 1,
        ...rates,
      };

      console.log(`Successfully fetched rates from ${source.name}`);
      return {
        success: true,
        rates: normalizedRates,
        timestamp: Date.now(),
      };
    } catch (error) {
      console.error(`Error fetching from ${source.name}:`, error);
      continue;
    }
  }

  // If all APIs fail, use mock data
  console.warn('All API sources failed, using mock rates');
  return {
    success: true,
    rates: MOCK_RATES,
    timestamp: Date.now(),
  };
}

/**
 * GET /api/rates - Fetch current exchange rates
 */
export async function GET(request: NextRequest) {
  try {
    const ratesResponse = await fetchExchangeRates();

    return NextResponse.json(ratesResponse, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200',
      },
    });
  } catch (error) {
    console.error('Unexpected error in rates API:', error);

    // Return mock rates even on unexpected errors
    return NextResponse.json(
      {
        success: true,
        rates: MOCK_RATES,
        timestamp: Date.now(),
        error: 'Using fallback rates',
      } as ExchangeRatesResponse,
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
        },
      }
    );
  }
}
