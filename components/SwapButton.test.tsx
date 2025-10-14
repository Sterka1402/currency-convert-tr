import { render, screen, fireEvent } from '@testing-library/react';
import { SwapButton } from './SwapButton';

describe('SwapButton', () => {
  const defaultProps = {
    onClick: jest.fn(),
    disabled: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render button', () => {
    render(<SwapButton {...defaultProps} />);
    const button = screen.getByRole('button', { name: /swap currencies/i });
    expect(button).toBeInTheDocument();
  });

  it('should call onClick when clicked', () => {
    render(<SwapButton {...defaultProps} />);
    const button = screen.getByRole('button', { name: /swap currencies/i });
    
    fireEvent.click(button);
    expect(defaultProps.onClick).toHaveBeenCalledTimes(1);
  });

  it('should be disabled when disabled prop is true', () => {
    render(<SwapButton {...defaultProps} disabled={true} />);
    const button = screen.getByRole('button', { name: /swap currencies/i });
    expect(button).toBeDisabled();
  });

  it('should not call onClick when disabled', () => {
    render(<SwapButton {...defaultProps} disabled={true} />);
    const button = screen.getByRole('button', { name: /swap currencies/i });
    
    fireEvent.click(button);
    expect(defaultProps.onClick).not.toHaveBeenCalled();
  });

  it('should have correct aria-label', () => {
    render(<SwapButton {...defaultProps} />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-label', 'Swap currencies');
  });

  it('should have correct title attribute', () => {
    render(<SwapButton {...defaultProps} />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('title', 'Swap currencies');
  });
});
