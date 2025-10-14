import { render, screen, fireEvent } from '@testing-library/react';
import { AmountInput } from './AmountInput';

describe('AmountInput', () => {
  const defaultProps = {
    value: 100,
    onChange: jest.fn(),
    disabled: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render with initial value', () => {
    render(<AmountInput {...defaultProps} />);
    const input = screen.getByLabelText(/amount/i) as HTMLInputElement;
    expect(input.value).toBe('100');
  });

  it('should call onChange with valid number', () => {
    render(<AmountInput {...defaultProps} />);
    const input = screen.getByLabelText(/amount/i);
    
    fireEvent.change(input, { target: { value: '250' } });
    expect(defaultProps.onChange).toHaveBeenCalledWith(250);
  });

  it('should show error for empty input', () => {
    render(<AmountInput {...defaultProps} />);
    const input = screen.getByLabelText(/amount/i);
    
    fireEvent.change(input, { target: { value: '' } });
    expect(screen.getByText(/amount is required/i)).toBeInTheDocument();
  });

  it('should show error for non-numeric input', () => {
    render(<AmountInput {...defaultProps} />);
    const input = screen.getByLabelText(/amount/i);
    
    fireEvent.change(input, { target: { value: 'abc' } });
    // When value is 'abc', the input field becomes empty, so we get "Amount is required"
    expect(screen.getByText(/amount is required/i)).toBeInTheDocument();
  });

  it('should show error for negative number', () => {
    render(<AmountInput {...defaultProps} />);
    const input = screen.getByLabelText(/amount/i);
    
    fireEvent.change(input, { target: { value: '-10' } });
    expect(screen.getByText(/amount must be greater than 0/i)).toBeInTheDocument();
  });

  it('should show error for zero', () => {
    render(<AmountInput {...defaultProps} />);
    const input = screen.getByLabelText(/amount/i);
    
    fireEvent.change(input, { target: { value: '0' } });
    expect(screen.getByText(/amount must be greater than 0/i)).toBeInTheDocument();
  });

  it('should handle decimal numbers', () => {
    render(<AmountInput {...defaultProps} />);
    const input = screen.getByLabelText(/amount/i);
    
    fireEvent.change(input, { target: { value: '123.45' } });
    expect(defaultProps.onChange).toHaveBeenCalledWith(123.45);
  });

  it('should show error for unreasonably large numbers and not call onChange', () => {
    render(<AmountInput {...defaultProps} />);
    const input = screen.getByLabelText(/amount/i);

    fireEvent.change(input, { target: { value: '1000001' } });
    expect(screen.getByText(/unreasonably large/i)).toBeInTheDocument();
    expect(defaultProps.onChange).not.toHaveBeenCalledWith(1000001);
  });

  it('should be disabled when disabled prop is true', () => {
    render(<AmountInput {...defaultProps} disabled={true} />);
    const input = screen.getByLabelText(/amount/i);
    expect(input).toBeDisabled();
  });

  it('should sync with external value changes', () => {
    const { rerender } = render(<AmountInput {...defaultProps} value={100} />);
    let input = screen.getByLabelText(/amount/i) as HTMLInputElement;
    expect(input.value).toBe('100');

    rerender(<AmountInput {...defaultProps} value={200} />);
    input = screen.getByLabelText(/amount/i) as HTMLInputElement;
    expect(input.value).toBe('200');
  });

  it('should format value on blur', () => {
    render(<AmountInput {...defaultProps} value={100} />);
    const input = screen.getByLabelText(/amount/i) as HTMLInputElement;
    
    fireEvent.change(input, { target: { value: '100.0' } });
    fireEvent.blur(input);
    
    expect(input.value).toBe('100');
  });
});
