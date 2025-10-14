'use client';

import React, { useState, useEffect } from 'react';
import { ConversionHistory as ConversionHistoryType } from '@/types';
import { getConversionHistory, clearConversionHistory } from '@/utils/storage';
import { formatCurrencyAmount, getCurrencyByCode } from '@/utils/currency';

/**
 * Conversion history component showing last 10 conversions
 */
export function ConversionHistory() {
  const [history, setHistory] = useState<ConversionHistoryType[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);

  // Load history on mount and set up listener for storage changes
  useEffect(() => {
    loadHistory();

    // Listen for custom storage events
    const handleStorageUpdate = () => {
      loadHistory();
    };

    window.addEventListener('conversionSaved', handleStorageUpdate);

    return () => {
      window.removeEventListener('conversionSaved', handleStorageUpdate);
    };
  }, []);

  const loadHistory = () => {
    const storedHistory = getConversionHistory();
    setHistory(storedHistory);
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all conversion history?')) {
      clearConversionHistory();
      setHistory([]);
    }
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (history.length === 0) {
    return null;
  }

  const displayedHistory = isExpanded ? history : history.slice(0, 3);

  return (
    <div className="w-full max-w-4xl mx-auto mt-8">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">
            Conversion History
            <span className="ml-2 text-sm font-normal text-gray-500">
              ({history.length} {history.length === 1 ? 'item' : 'items'})
            </span>
          </h2>
          <button
            onClick={handleClearHistory}
            className="text-sm text-red-600 hover:text-red-700 font-medium transition-colors"
            aria-label="Clear history"
          >
            Clear All
          </button>
        </div>

        <div className="space-y-3">
          {displayedHistory.map((item) => {
            const fromCurrency = getCurrencyByCode(item.fromCurrency);
            const toCurrency = getCurrencyByCode(item.toCurrency);

            return (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                    <span>
                      {fromCurrency?.symbol} {formatCurrencyAmount(item.amount, item.fromCurrency)}{' '}
                      {item.fromCurrency}
                    </span>
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                    <span>
                      {toCurrency?.symbol} {formatCurrencyAmount(item.result, item.toCurrency)}{' '}
                      {item.toCurrency}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Rate: 1 {item.fromCurrency} = {item.rate.toFixed(4)} {item.toCurrency}
                  </div>
                </div>
                <div className="text-xs text-gray-400 ml-4">
                  {formatDate(item.timestamp)}
                </div>
              </div>
            );
          })}
        </div>

        {history.length > 3 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full mt-4 py-2 text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors"
            aria-label={isExpanded ? 'Show less history' : 'Show more history'}
          >
            {isExpanded ? (
              <span className="flex items-center justify-center gap-1">
                Show Less
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </span>
            ) : (
              <span className="flex items-center justify-center gap-1">
                Show More ({history.length - 3} more)
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
