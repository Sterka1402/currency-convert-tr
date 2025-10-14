import { Currency, CurrencyCode } from '@/types';

/**
 * List of supported currencies with metadata
 */
export const CURRENCIES: Currency[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', flag: '🇨🇭' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', flag: '🇨🇳' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳' },
  { code: 'MXN', name: 'Mexican Peso', symbol: 'MX$', flag: '🇲🇽' },
];

/**
 * Default currency codes
 */
export const DEFAULT_FROM_CURRENCY: CurrencyCode = 'USD';
export const DEFAULT_TO_CURRENCY: CurrencyCode = 'EUR';
export const DEFAULT_AMOUNT = 1;

/**
 * Base currency for conversions (all rates are relative to USD)
 */
export const BASE_CURRENCY: CurrencyCode = 'USD';

/**
 * Get currency metadata by code
 */
export function getCurrencyByCode(code: CurrencyCode): Currency | undefined {
  return CURRENCIES.find((currency) => currency.code === code);
}

/**
 * Convert between currencies using USD as base
 * Formula: amount / fromRate * toRate
 */
export function convertCurrency(
  amount: number,
  fromRate: number,
  toRate: number
): number {
  if (fromRate === 0) return 0;
  return (amount / fromRate) * toRate;
}

/**
 * Format currency amount with proper decimal places
 */
export function formatCurrencyAmount(amount: number, currencyCode: CurrencyCode): string {
  const currency = getCurrencyByCode(currencyCode);
  const decimals = currencyCode === 'JPY' ? 0 : 2; // JPY doesn't use decimal places
  
  return new Intl.NumberFormat('en-US', {
    style: 'decimal',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

/**
 * Validate if string is a valid currency code
 */
export function isValidCurrencyCode(code: string): code is CurrencyCode {
  return CURRENCIES.some((currency) => currency.code === code);
}

/**
 * Validate if amount is valid
 */
export function isValidAmount(amount: number): boolean {
  return !isNaN(amount) && amount > 0 && isFinite(amount);
}
