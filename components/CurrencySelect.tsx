'use client';

import React from 'react';
import { CurrencyCode } from '@/types';
import { CURRENCIES } from '@/utils/currency';

interface CurrencySelectProps {
  value: CurrencyCode;
  onChange: (currency: CurrencyCode) => void;
  label: string;
  disabled?: boolean;
  id: string;
}

/**
 * Currency dropdown select component
 */
export function CurrencySelect({
  value,
  onChange,
  label,
  disabled = false,
  id,
}: CurrencySelectProps) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value as CurrencyCode);
  };

  return (
    <div className="flex flex-col w-full">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
        aria-label={label}
      >
        {CURRENCIES.map((currency) => (
          <option key={currency.code} value={currency.code}>
            {currency.flag} {currency.code} - {currency.name}
          </option>
        ))}
      </select>
    </div>
  );
}
