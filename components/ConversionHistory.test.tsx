import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ConversionHistory } from './ConversionHistory';
import { ConversionHistory as ConversionHistoryType } from '@/types';
import * as storageUtils from '@/utils/storage';

// Mock storage utilities
jest.mock('@/utils/storage', () => ({
  getConversionHistory: jest.fn(),
  clearConversionHistory: jest.fn(),
}));

describe('ConversionHistory', () => {
  const mockHistory: ConversionHistoryType[] = [
    {
      id: '1',
      amount: 100,
      fromCurrency: 'USD',
      toCurrency: 'EUR',
      result: 92,
      rate: 0.92,
      timestamp: Date.now() - 1000, // 1 second ago
    },
    {
      id: '2',
      amount: 50,
      fromCurrency: 'GBP',
      toCurrency: 'USD',
      result: 63.29,
      rate: 1.2658,
      timestamp: Date.now() - 3600000, // 1 hour ago
    },
    {
      id: '3',
      amount: 1000,
      fromCurrency: 'JPY',
      toCurrency: 'USD',
      result: 6.69,
      rate: 0.00669,
      timestamp: Date.now() - 7200000, // 2 hours ago
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    (storageUtils.getConversionHistory as jest.Mock).mockReturnValue([]);
  });

  it('should not render when history is empty', () => {
    const { container } = render(<ConversionHistory />);
    expect(container.firstChild).toBeNull();
  });

  it('should render history items', () => {
    (storageUtils.getConversionHistory as jest.Mock).mockReturnValue(mockHistory);
    
    render(<ConversionHistory />);
    
    expect(screen.getByText('Conversion History')).toBeInTheDocument();
    expect(screen.getByText(/3 items/)).toBeInTheDocument();
  });

  it('should display conversion details correctly', () => {
    (storageUtils.getConversionHistory as jest.Mock).mockReturnValue([mockHistory[0]]);
    
    render(<ConversionHistory />);
    
    expect(screen.getByText(/\$ 100.00 USD/)).toBeInTheDocument();
    expect(screen.getByText(/€ 92.00 EUR/)).toBeInTheDocument();
    expect(screen.getByText(/Rate: 1 USD = 0.9200 EUR/)).toBeInTheDocument();
  });

  it('should show only 3 items initially when history is longer', () => {
    const longHistory = Array.from({ length: 5 }, (_, i) => ({
      ...mockHistory[0],
      id: `${i + 1}`,
      timestamp: Date.now() - i * 1000,
    }));
    
    (storageUtils.getConversionHistory as jest.Mock).mockReturnValue(longHistory);
    
    render(<ConversionHistory />);
    
    const historyItems = screen.getAllByText(/USD/);
    // Each item has USD twice (from and rate), plus the Show More button
    expect(screen.getByText(/Show More \(2 more\)/)).toBeInTheDocument();
  });

  it('should expand to show all items when "Show More" is clicked', () => {
    const longHistory = Array.from({ length: 5 }, (_, i) => ({
      ...mockHistory[0],
      id: `${i + 1}`,
      timestamp: Date.now() - i * 1000,
    }));
    
    (storageUtils.getConversionHistory as jest.Mock).mockReturnValue(longHistory);
    
    render(<ConversionHistory />);
    
    const showMoreButton = screen.getByText(/Show More/);
    fireEvent.click(showMoreButton);
    
    expect(screen.getByText(/Show Less/)).toBeInTheDocument();
  });

  it('should collapse when "Show Less" is clicked', () => {
    const longHistory = Array.from({ length: 5 }, (_, i) => ({
      ...mockHistory[0],
      id: `${i + 1}`,
      timestamp: Date.now() - i * 1000,
    }));
    
    (storageUtils.getConversionHistory as jest.Mock).mockReturnValue(longHistory);
    
    render(<ConversionHistory />);
    
    // Expand first
    const showMoreButton = screen.getByText(/Show More/);
    fireEvent.click(showMoreButton);
    
    // Then collapse
    const showLessButton = screen.getByText(/Show Less/);
    fireEvent.click(showLessButton);
    
    expect(screen.getByText(/Show More/)).toBeInTheDocument();
  });

  it('should call clearConversionHistory when Clear All is clicked and confirmed', () => {
    (storageUtils.getConversionHistory as jest.Mock).mockReturnValue(mockHistory);
    
    // Mock window.confirm to return true
    global.confirm = jest.fn(() => true);
    
    render(<ConversionHistory />);
    
    const clearButton = screen.getByText('Clear All');
    fireEvent.click(clearButton);
    
    expect(storageUtils.clearConversionHistory).toHaveBeenCalled();
    expect(global.confirm).toHaveBeenCalledWith('Are you sure you want to clear all conversion history?');
  });

  it('should not clear history when user cancels confirmation', () => {
    (storageUtils.getConversionHistory as jest.Mock).mockReturnValue(mockHistory);
    
    // Mock window.confirm to return false
    global.confirm = jest.fn(() => false);
    
    render(<ConversionHistory />);
    
    const clearButton = screen.getByText('Clear All');
    fireEvent.click(clearButton);
    
    expect(storageUtils.clearConversionHistory).not.toHaveBeenCalled();
  });

  it('should format timestamps correctly', () => {
    const historyWithVariousTimes: ConversionHistoryType[] = [
      {
        ...mockHistory[0],
        timestamp: Date.now() - 30000, // 30 seconds ago - should show "Just now"
      },
      {
        ...mockHistory[1],
        timestamp: Date.now() - 300000, // 5 minutes ago
      },
      {
        ...mockHistory[2],
        timestamp: Date.now() - 7200000, // 2 hours ago
      },
    ];
    
    (storageUtils.getConversionHistory as jest.Mock).mockReturnValue(historyWithVariousTimes);
    
    render(<ConversionHistory />);
    
    expect(screen.getByText('Just now')).toBeInTheDocument();
    expect(screen.getByText(/5m ago/)).toBeInTheDocument();
    expect(screen.getByText(/2h ago/)).toBeInTheDocument();
  });

  it('should update history when conversionSaved event is dispatched', async () => {
    const initialHistory = [mockHistory[0]];
    const updatedHistory = [...mockHistory];
    
    (storageUtils.getConversionHistory as jest.Mock)
      .mockReturnValueOnce(initialHistory)
      .mockReturnValueOnce(updatedHistory);
    
    render(<ConversionHistory />);
    
    // Initially should show 1 item
    expect(screen.getByText(/1 item/)).toBeInTheDocument();
    
    // Dispatch custom event
    window.dispatchEvent(new CustomEvent('conversionSaved'));
    
    // Should update to show 3 items
    await waitFor(() => {
      expect(screen.getByText(/3 items/)).toBeInTheDocument();
    });
  });

  it('should display currency symbols correctly', () => {
    (storageUtils.getConversionHistory as jest.Mock).mockReturnValue([
      {
        id: '1',
        amount: 100,
        fromCurrency: 'GBP',
        toCurrency: 'JPY',
        result: 18500,
        rate: 185,
        timestamp: Date.now(),
      },
    ]);
    
    render(<ConversionHistory />);
    
    expect(screen.getByText(/£ 100.00 GBP/)).toBeInTheDocument();
    expect(screen.getByText(/¥ 18,500 JPY/)).toBeInTheDocument();
  });

  it('should have proper ARIA labels', () => {
    (storageUtils.getConversionHistory as jest.Mock).mockReturnValue(mockHistory);
    
    render(<ConversionHistory />);
    
    expect(screen.getByLabelText('Clear history')).toBeInTheDocument();
  });

  it('should show correct item count in singular form', () => {
    (storageUtils.getConversionHistory as jest.Mock).mockReturnValue([mockHistory[0]]);
    
    render(<ConversionHistory />);
    
    expect(screen.getByText(/1 item/)).toBeInTheDocument();
  });

  it('should show correct item count in plural form', () => {
    (storageUtils.getConversionHistory as jest.Mock).mockReturnValue(mockHistory);
    
    render(<ConversionHistory />);
    
    expect(screen.getByText(/3 items/)).toBeInTheDocument();
  });
});
