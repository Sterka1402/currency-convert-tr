/**
 * @jest-environment node
 */
import { GET } from './route';
import { NextRequest } from 'next/server';

describe('API Route: /api/rates', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Reset the fetch mock
    (global.fetch as jest.Mock).mockReset();
  });

  it('should return exchange rates from Frankfurter API', async () => {
    const mockRatesData = {
      rates: {
        EUR: 0.92,
        GBP: 0.79,
        JPY: 149.50,
      },
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockRatesData,
    });

    const request = new NextRequest('http://localhost:3000/api/rates');
    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.rates).toBeDefined();
    expect(data.rates.USD).toBe(1);
    expect(data.timestamp).toBeDefined();
  });

  it('should fall back to ExchangeRate-API when Frankfurter fails', async () => {
    const mockRatesData = {
      rates: {
        USD: 1,
        EUR: 0.92,
        GBP: 0.79,
      },
    };

    // First API call fails
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('API Error'));

    // Second API call succeeds
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockRatesData,
    });

    const request = new NextRequest('http://localhost:3000/api/rates');
    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.rates).toBeDefined();
  });

  it('should return mock rates when all APIs fail', async () => {
    (global.fetch as jest.Mock).mockRejectedValue(new Error('Network Error'));

    const request = new NextRequest('http://localhost:3000/api/rates');
    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.rates).toBeDefined();
    expect(data.rates.USD).toBe(1);
    expect(data.rates.EUR).toBeDefined();
  });

  it('should handle timeout errors', async () => {
    (global.fetch as jest.Mock).mockImplementation(() =>
      new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Timeout')), 100);
      })
    );

    const request = new NextRequest('http://localhost:3000/api/rates');
    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.rates).toBeDefined();
  });

  it('should include cache control headers', async () => {
    const mockRatesData = {
      rates: {
        EUR: 0.92,
      },
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockRatesData,
    });

    const request = new NextRequest('http://localhost:3000/api/rates');
    const response = await GET(request);

    expect(response.headers.get('Cache-Control')).toContain('3600');
  });

  it('should normalize rates to include USD as 1', async () => {
    const mockRatesData = {
      rates: {
        EUR: 0.92,
        GBP: 0.79,
      },
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockRatesData,
    });

    const request = new NextRequest('http://localhost:3000/api/rates');
    const response = await GET(request);
    const data = await response.json();

    expect(data.rates.USD).toBe(1);
  });

  it('should handle non-ok response status', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    // Should fall back to mock rates
    const request = new NextRequest('http://localhost:3000/api/rates');
    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.rates).toBeDefined();
  });
});
