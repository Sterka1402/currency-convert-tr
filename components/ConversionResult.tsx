'use client';

import React from 'react';
import { ConversionResult as ConversionResultType } from '@/types';
import { formatCurrencyAmount, getCurrencyByCode } from '@/utils/currency';

interface ConversionResultProps {
  result: ConversionResultType | null;
}

/**
 * Conversion result display component
 */
export function ConversionResult({ result }: ConversionResultProps) {
  if (!result) {
    return (
      <div className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-center text-gray-500">Enter an amount to see the conversion</p>
      </div>
    );
  }

  const fromCurrency = getCurrencyByCode(result.fromCurrency);
  const toCurrency = getCurrencyByCode(result.toCurrency);

  const formattedAmount = formatCurrencyAmount(result.amount, result.fromCurrency);
  const formattedResult = formatCurrencyAmount(result.convertedAmount, result.toCurrency);
  const formattedRate = result.exchangeRate.toFixed(6);

  return (
    <div className="mt-6 p-6 bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg border border-primary-200 shadow-sm">
      <div className="text-center">
        <div className="text-sm text-gray-600 mb-2">Converted Amount</div>
        <div className="text-3xl font-bold text-primary-900 mb-4">
          {toCurrency?.symbol} {formattedResult} {result.toCurrency}
        </div>
        
        <div className="pt-4 border-t border-primary-200">
          <div className="text-sm text-gray-700">
            <div className="mb-2">
              {fromCurrency?.symbol} {formattedAmount} {result.fromCurrency} ={' '}
              {toCurrency?.symbol} {formattedResult} {result.toCurrency}
            </div>
            <div className="text-xs text-gray-600">
              Exchange Rate: 1 {result.fromCurrency} = {formattedRate} {result.toCurrency}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
