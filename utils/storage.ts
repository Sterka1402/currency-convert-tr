import { ConversionHistory } from '@/types';

const STORAGE_KEY = 'currency_converter_history';
const MAX_HISTORY_ITEMS = 10;

/**
 * Get conversion history from localStorage
 */
export function getConversionHistory(): ConversionHistory[] {
  try {
    if (typeof window === 'undefined') return [];
    
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const history = JSON.parse(stored);
    return Array.isArray(history) ? history : [];
  } catch (error) {
    console.error('Error reading conversion history:', error);
    return [];
  }
}

/**
 * Save conversion to history (FIFO - keeps last 10 items)
 */
export function saveConversionToHistory(conversion: ConversionHistory): void {
  try {
    if (typeof window === 'undefined') return;
    
    const history = getConversionHistory();
    
    // Add new conversion at the beginning
    history.unshift(conversion);
    
    // Keep only the last MAX_HISTORY_ITEMS items (FIFO)
    const trimmedHistory = history.slice(0, MAX_HISTORY_ITEMS);
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmedHistory));
    
    // Dispatch custom event to notify components about the update
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('conversionSaved'));
    }
  } catch (error) {
    console.error('Error saving conversion history:', error);
    // Handle quota exceeded or privacy mode
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      console.warn('LocalStorage quota exceeded. Clearing old history.');
      clearConversionHistory();
    }
  }
}

/**
 * Clear all conversion history
 */
export function clearConversionHistory(): void {
  try {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing conversion history:', error);
  }
}

/**
 * Check if localStorage is available
 */
export function isStorageAvailable(): boolean {
  try {
    if (typeof window === 'undefined') return false;
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, 'test');
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}
