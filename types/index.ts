/**
 * Supported currency codes
 */
export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'JPY' | 'CAD' | 'AUD' | 'CHF' | 'CNY' | 'INR' | 'MXN';

/**
 * Exchange rate data structure
 */
export interface ExchangeRates {
  [currency: string]: number;
}

/**
 * API response structure for exchange rates
 */
export interface ExchangeRatesResponse {
  success: boolean;
  rates: ExchangeRates;
  timestamp: number;
  error?: string;
}

/**
 * Conversion history item
 */
export interface ConversionHistory {
  id: string;
  amount: number;
  fromCurrency: CurrencyCode;
  toCurrency: CurrencyCode;
  result: number;
  rate: number;
  timestamp: number;
}

/**
 * Currency metadata
 */
export interface Currency {
  code: CurrencyCode;
  name: string;
  symbol: string;
  flag: string;
}

/**
 * Conversion parameters
 */
export interface ConversionParams {
  amount: number;
  fromCurrency: CurrencyCode;
  toCurrency: CurrencyCode;
}

/**
 * Conversion result
 */
export interface ConversionResult {
  convertedAmount: number;
  exchangeRate: number;
  fromCurrency: CurrencyCode;
  toCurrency: CurrencyCode;
  amount: number;
}
