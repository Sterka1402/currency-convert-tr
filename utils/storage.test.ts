import {
  getConversionHistory,
  saveConversionToHistory,
  clearConversionHistory,
  isStorageAvailable,
} from './storage';
import { ConversionHistory } from '@/types';

const mockHistory: ConversionHistory = {
  id: '1',
  amount: 100,
  fromCurrency: 'USD',
  toCurrency: 'EUR',
  result: 92,
  rate: 0.92,
  timestamp: Date.now(),
};

describe('Storage Utilities', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
    jest.clearAllMocks();
  });

  describe('isStorageAvailable', () => {
    it('should return true when localStorage is available', () => {
      expect(isStorageAvailable()).toBe(true);
    });

    it('should return false when localStorage throws', () => {
      const setItemSpy = jest.spyOn(Storage.prototype, 'setItem');
      setItemSpy.mockImplementation(() => {
        throw new Error('Storage not available');
      });

      expect(isStorageAvailable()).toBe(false);

      setItemSpy.mockRestore();
    });
  });

  describe('getConversionHistory', () => {
    it('should return empty array when no history exists', () => {
      const history = getConversionHistory();
      expect(history).toEqual([]);
    });

    it('should return stored history', () => {
      localStorage.setItem('currency_converter_history', JSON.stringify([mockHistory]));
      const history = getConversionHistory();
      expect(history).toEqual([mockHistory]);
    });

    it('should return empty array for invalid JSON', () => {
      localStorage.setItem('currency_converter_history', 'invalid json');
      const history = getConversionHistory();
      expect(history).toEqual([]);
    });

    it('should return empty array for non-array data', () => {
      localStorage.setItem('currency_converter_history', JSON.stringify({ not: 'array' }));
      const history = getConversionHistory();
      expect(history).toEqual([]);
    });
  });

  describe('saveConversionToHistory', () => {
    it('should save conversion to history', () => {
      saveConversionToHistory(mockHistory);
      const history = getConversionHistory();
      expect(history).toHaveLength(1);
      expect(history[0]).toEqual(mockHistory);
    });

    it('should add new conversions to the beginning (FIFO)', () => {
      const history1: ConversionHistory = { ...mockHistory, id: '1' };
      const history2: ConversionHistory = { ...mockHistory, id: '2' };
      
      saveConversionToHistory(history1);
      saveConversionToHistory(history2);
      
      const history = getConversionHistory();
      expect(history[0].id).toBe('2');
      expect(history[1].id).toBe('1');
    });

    it('should limit history to 10 items', () => {
      // Add 12 items
      for (let i = 0; i < 12; i++) {
        saveConversionToHistory({ ...mockHistory, id: `${i}` });
      }
      
      const history = getConversionHistory();
      expect(history).toHaveLength(10);
      expect(history[0].id).toBe('11'); // Most recent
      expect(history[9].id).toBe('2');  // Oldest kept (0 and 1 removed)
    });

    it('should handle storage errors gracefully', () => {
      const setItemSpy = jest.spyOn(Storage.prototype, 'setItem');
      setItemSpy.mockImplementation(() => {
        throw new Error('Storage error');
      });

      expect(() => saveConversionToHistory(mockHistory)).not.toThrow();

      setItemSpy.mockRestore();
    });

    it('should handle quota exceeded error gracefully', () => {
      const setItemSpy = jest.spyOn(Storage.prototype, 'setItem');
      const removeItemSpy = jest.spyOn(Storage.prototype, 'removeItem');
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
      
      // Create a proper DOMException with QuotaExceededError code
      const quotaError = (() => {
        try {
          localStorage.setItem('test', 'x'.repeat(10 * 1024 * 1024)); // Try to exceed quota
        } catch (e) {
          return e;
        }
        // Fallback if above doesn't throw
        const err = new Error('QuotaExceededError') as any;
        err.code = 22;
        err.name = 'QuotaExceededError';
        return err;
      })();
      
      setItemSpy.mockImplementation(() => {
        throw quotaError;
      });

      saveConversionToHistory(mockHistory);
      
      // Should have called removeItem to clear history
      expect(removeItemSpy).toHaveBeenCalled();

      setItemSpy.mockRestore();
      removeItemSpy.mockRestore();
      consoleSpy.mockRestore();
    });
  });

  describe('clearConversionHistory', () => {
    it('should clear all history', () => {
      // Directly set the value in localStorage
      localStorage.setItem('currency_converter_history', JSON.stringify([mockHistory]));
      const history = getConversionHistory();
      expect(history).toHaveLength(1);
      
      clearConversionHistory();
      const clearedHistory = getConversionHistory();
      expect(clearedHistory).toEqual([]);
    });

    it('should handle errors gracefully', () => {
      const removeItemSpy = jest.spyOn(Storage.prototype, 'removeItem');
      removeItemSpy.mockImplementation(() => {
        throw new Error('Remove error');
      });

      expect(() => clearConversionHistory()).not.toThrow();

      removeItemSpy.mockRestore();
    });
  });
});
