import {
  CURRENCIES,
  DEFAULT_FROM_CURRENCY,
  DEFAULT_TO_CURRENCY,
  BASE_CURRENCY,
  getCurrencyByCode,
  convertCurrency,
  formatCurrencyAmount,
  isValidCurrencyCode,
  isValidAmount,
} from './currency';

describe('Currency Utilities', () => {
  describe('Constants', () => {
    it('should have 10 supported currencies', () => {
      expect(CURRENCIES).toHaveLength(10);
    });

    it('should have correct default currencies', () => {
      expect(DEFAULT_FROM_CURRENCY).toBe('USD');
      expect(DEFAULT_TO_CURRENCY).toBe('EUR');
      expect(BASE_CURRENCY).toBe('USD');
    });
  });

  describe('getCurrencyByCode', () => {
    it('should return currency metadata for valid code', () => {
      const usd = getCurrencyByCode('USD');
      expect(usd).toBeDefined();
      expect(usd?.code).toBe('USD');
      expect(usd?.name).toBe('US Dollar');
      expect(usd?.symbol).toBe('$');
    });

    it('should return undefined for invalid code', () => {
      const invalid = getCurrencyByCode('XXX' as any);
      expect(invalid).toBeUndefined();
    });
  });

  describe('convertCurrency', () => {
    it('should convert correctly from USD to EUR', () => {
      const result = convertCurrency(100, 1, 0.92);
      expect(result).toBeCloseTo(92, 2);
    });

    it('should convert correctly from EUR to USD', () => {
      const result = convertCurrency(100, 0.92, 1);
      expect(result).toBeCloseTo(108.7, 1);
    });

    it('should handle same currency conversion', () => {
      const result = convertCurrency(100, 1, 1);
      expect(result).toBe(100);
    });

    it('should return 0 when fromRate is 0', () => {
      const result = convertCurrency(100, 0, 1);
      expect(result).toBe(0);
    });

    it('should handle decimal amounts', () => {
      const result = convertCurrency(123.45, 1, 0.85);
      expect(result).toBeCloseTo(104.9325, 2);
    });
  });

  describe('formatCurrencyAmount', () => {
    it('should format USD with 2 decimal places', () => {
      const formatted = formatCurrencyAmount(1234.567, 'USD');
      expect(formatted).toBe('1,234.57');
    });

    it('should format JPY with 0 decimal places', () => {
      const formatted = formatCurrencyAmount(1234.567, 'JPY');
      expect(formatted).toBe('1,235');
    });

    it('should format EUR with 2 decimal places', () => {
      const formatted = formatCurrencyAmount(999.99, 'EUR');
      expect(formatted).toBe('999.99');
    });

    it('should handle zero amounts', () => {
      const formatted = formatCurrencyAmount(0, 'USD');
      expect(formatted).toBe('0.00');
    });
  });

  describe('isValidCurrencyCode', () => {
    it('should return true for valid currency codes', () => {
      expect(isValidCurrencyCode('USD')).toBe(true);
      expect(isValidCurrencyCode('EUR')).toBe(true);
      expect(isValidCurrencyCode('GBP')).toBe(true);
    });

    it('should return false for invalid currency codes', () => {
      expect(isValidCurrencyCode('XXX')).toBe(false);
      expect(isValidCurrencyCode('abc')).toBe(false);
      expect(isValidCurrencyCode('')).toBe(false);
    });
  });

  describe('isValidAmount', () => {
    it('should return true for valid amounts', () => {
      expect(isValidAmount(1)).toBe(true);
      expect(isValidAmount(100.50)).toBe(true);
      expect(isValidAmount(0.01)).toBe(true);
    });

    it('should return false for invalid amounts', () => {
      expect(isValidAmount(0)).toBe(false);
      expect(isValidAmount(-5)).toBe(false);
      expect(isValidAmount(NaN)).toBe(false);
      expect(isValidAmount(Infinity)).toBe(false);
      expect(isValidAmount(-Infinity)).toBe(false);
    });
  });
});
