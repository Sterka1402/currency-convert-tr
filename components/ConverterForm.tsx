'use client';

import React from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CurrencyCode, ExchangeRates } from '@/types';
import { useConverter } from '@/hooks/useConverter';
import { DEFAULT_AMOUNT, DEFAULT_FROM_CURRENCY, DEFAULT_TO_CURRENCY, isValidCurrencyCode } from '@/utils/currency';
import { AmountInput } from './AmountInput';
import { CurrencySelect } from './CurrencySelect';
import { SwapButton } from './SwapButton';
import { ConversionResult } from './ConversionResult';

interface ConverterFormProps {
  rates: ExchangeRates | null;
}

/**
 * Main converter form orchestrator component
 */
export function ConverterForm({ rates }: ConverterFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Initialize from URL params
  const getInitialAmount = (): number => {
    const param = searchParams.get('amount');
    if (param) {
      const num = parseFloat(param);
      if (!isNaN(num) && num > 0) return num;
    }
    return DEFAULT_AMOUNT;
  };

  const getInitialFromCurrency = (): CurrencyCode => {
    const param = searchParams.get('from');
    if (param && isValidCurrencyCode(param)) return param;
    return DEFAULT_FROM_CURRENCY;
  };

  const getInitialToCurrency = (): CurrencyCode => {
    const param = searchParams.get('to');
    if (param && isValidCurrencyCode(param)) return param;
    return DEFAULT_TO_CURRENCY;
  };

  const {
    amount,
    fromCurrency,
    toCurrency,
    result,
    updateAmount,
    updateFromCurrency,
    updateToCurrency,
    swapCurrencies,
  } = useConverter({
    rates,
    initialAmount: getInitialAmount(),
    initialFromCurrency: getInitialFromCurrency(),
    initialToCurrency: getInitialToCurrency(),
  });

  // Update URL when state changes
  React.useEffect(() => {
    const params = new URLSearchParams();
    params.set('amount', amount.toString());
    params.set('from', fromCurrency);
    params.set('to', toCurrency);
    
    router.replace(`?${params.toString()}`, { scroll: false });
  }, [amount, fromCurrency, toCurrency, router]);

  const handleSwap = () => {
    swapCurrencies();
  };

  const disabled = !rates;

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Convert Currency</h2>
        
        <div className="space-y-6">
          {/* Amount and Currency Selectors Row */}
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-end">
            <div className="w-full md:w-1/3">
              <AmountInput
                value={amount}
                onChange={updateAmount}
                disabled={disabled}
              />
            </div>
            
            <div className="w-full md:w-1/3">
              <CurrencySelect
                id="from-currency"
                label="From"
                value={fromCurrency}
                onChange={updateFromCurrency}
                disabled={disabled}
              />
            </div>

            <div className="flex justify-center md:block">
              <SwapButton onClick={handleSwap} disabled={disabled} />
            </div>

            <div className="w-full md:w-1/3">
              <CurrencySelect
                id="to-currency"
                label="To"
                value={toCurrency}
                onChange={updateToCurrency}
                disabled={disabled}
              />
            </div>
          </div>

          {/* Result Display */}
          <ConversionResult result={result} />
        </div>
      </div>
    </div>
  );
}
