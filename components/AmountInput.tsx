'use client';

import React from 'react';

interface AmountInputProps {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}

/**
 * Amount input component with validation and formatting
 */
export function AmountInput({ value, onChange, disabled = false }: AmountInputProps) {
  // Treat extremely large amounts as unnecessary and invalid
  const MAX_REASONABLE_AMOUNT = 1_000_000; // one million
  const [inputValue, setInputValue] = React.useState<string>(value.toString());
  const [error, setError] = React.useState<string>('');

  // Sync external value changes
  React.useEffect(() => {
    setInputValue(value.toString());
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);

    // Validate input
    if (newValue === '') {
      setError('Amount is required');
      return;
    }

    const numValue = parseFloat(newValue);

    if (isNaN(numValue)) {
      setError('Please enter a valid number');
      return;
    }

    if (numValue <= 0) {
      setError('Amount must be greater than 0');
      return;
    }

    if (!isFinite(numValue)) {
      setError('Amount must be a finite number');
      return;
    }

    if (numValue > MAX_REASONABLE_AMOUNT) {
      setError('Amount is unreasonably large');
      return;
    }

    // Clear error and update value
    setError('');
    onChange(numValue);
  };

  const handleBlur = () => {
    // Format on blur if valid
    if (!error && inputValue) {
      const numValue = parseFloat(inputValue);
      if (!isNaN(numValue) && numValue > 0) {
        setInputValue(numValue.toString());
      }
    }
  };

  return (
    <div className="flex flex-col w-full">
      <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
        Amount
      </label>
      <input
        id="amount"
        type="number"
        value={inputValue}
        onChange={handleChange}
        onBlur={handleBlur}
        disabled={disabled}
        step="any"
        min="0"
        placeholder="Enter amount"
        className={`block w-full px-4 py-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 disabled:bg-gray-100 disabled:cursor-not-allowed ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
        aria-invalid={!!error}
        aria-describedby={error ? 'amount-error' : undefined}
      />
      {error && (
        <p id="amount-error" className="mt-1 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
