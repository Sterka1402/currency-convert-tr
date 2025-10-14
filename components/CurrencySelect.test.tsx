import { render, screen, fireEvent } from '@testing-library/react';
import { CurrencySelect } from './CurrencySelect';
import { CurrencyCode } from '@/types';

describe('CurrencySelect', () => {
  const defaultProps = {
    value: 'USD' as CurrencyCode,
    onChange: jest.fn(),
    label: 'From Currency',
    id: 'from-currency',
    disabled: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render with correct label', () => {
    render(<CurrencySelect {...defaultProps} />);
    expect(screen.getByLabelText(/from currency/i)).toBeInTheDocument();
  });

  it('should display selected currency', () => {
    render(<CurrencySelect {...defaultProps} />);
    const select = screen.getByLabelText(/from currency/i) as HTMLSelectElement;
    expect(select.value).toBe('USD');
  });

  it('should render all currency options', () => {
    render(<CurrencySelect {...defaultProps} />);
    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(10);
  });

  it('should call onChange when selection changes', () => {
    render(<CurrencySelect {...defaultProps} />);
    const select = screen.getByLabelText(/from currency/i);
    
    fireEvent.change(select, { target: { value: 'EUR' } });
    expect(defaultProps.onChange).toHaveBeenCalledWith('EUR');
  });

  it('should be disabled when disabled prop is true', () => {
    render(<CurrencySelect {...defaultProps} disabled={true} />);
    const select = screen.getByLabelText(/from currency/i);
    expect(select).toBeDisabled();
  });

  it('should have correct id attribute', () => {
    render(<CurrencySelect {...defaultProps} id="test-id" />);
    const select = screen.getByLabelText(/from currency/i);
    expect(select).toHaveAttribute('id', 'test-id');
  });

  it('should display currency with flag and name', () => {
    render(<CurrencySelect {...defaultProps} />);
    expect(screen.getByText(/🇺🇸 USD - US Dollar/)).toBeInTheDocument();
    expect(screen.getByText(/🇪🇺 EUR - Euro/)).toBeInTheDocument();
  });
});
