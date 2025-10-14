import { render, screen } from '@testing-library/react';
import { ConversionResult } from './ConversionResult';
import { ConversionResult as ConversionResultType } from '@/types';

describe('ConversionResult', () => {
  const mockResult: ConversionResultType = {
    amount: 100,
    fromCurrency: 'USD',
    toCurrency: 'EUR',
    convertedAmount: 92,
    exchangeRate: 0.92,
  };

  it('should display placeholder when no result', () => {
    render(<ConversionResult result={null} />);
    expect(screen.getByText(/enter an amount to see the conversion/i)).toBeInTheDocument();
  });

  it('should display converted amount', () => {
    render(<ConversionResult result={mockResult} />);
    const heading = screen.getByText(/Converted Amount/i);
    expect(heading).toBeInTheDocument();
    expect(screen.getAllByText(/€ 92.00 EUR/)[0]).toBeInTheDocument();
  });

  it('should display conversion details', () => {
    render(<ConversionResult result={mockResult} />);
    expect(screen.getByText(/\$ 100.00 USD = € 92.00 EUR/)).toBeInTheDocument();
  });

  it('should display exchange rate', () => {
    render(<ConversionResult result={mockResult} />);
    expect(screen.getByText(/Exchange Rate: 1 USD = 0.920000 EUR/)).toBeInTheDocument();
  });

  it('should handle JPY currency (no decimals)', () => {
    const jpyResult: ConversionResultType = {
      amount: 100,
      fromCurrency: 'USD',
      toCurrency: 'JPY',
      convertedAmount: 14950,
      exchangeRate: 149.50,
    };

    render(<ConversionResult result={jpyResult} />);
    expect(screen.getAllByText(/¥ 14,950 JPY/)[0]).toBeInTheDocument();
  });

  it('should format large numbers with commas', () => {
    const largeResult: ConversionResultType = {
      amount: 10000,
      fromCurrency: 'USD',
      toCurrency: 'EUR',
      convertedAmount: 9200,
      exchangeRate: 0.92,
    };

    render(<ConversionResult result={largeResult} />);
    expect(screen.getAllByText(/€ 9,200.00 EUR/)[0]).toBeInTheDocument();
  });

  it('should display correct currency symbols', () => {
    const gbpResult: ConversionResultType = {
      amount: 100,
      fromCurrency: 'USD',
      toCurrency: 'GBP',
      convertedAmount: 79,
      exchangeRate: 0.79,
    };

    render(<ConversionResult result={gbpResult} />);
    expect(screen.getAllByText(/£ 79.00 GBP/)[0]).toBeInTheDocument();
  });
});
