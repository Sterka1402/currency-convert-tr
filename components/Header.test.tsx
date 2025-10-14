import { render, screen } from '@testing-library/react';
import { Header } from './Header';

describe('Header', () => {
  it('should render the title', () => {
    render(<Header />);
    expect(screen.getByText('Currency Converter')).toBeInTheDocument();
  });

  it('should render the description', () => {
    render(<Header />);
    expect(screen.getByText(/Convert between currencies with real-time exchange rates/i)).toBeInTheDocument();
  });

  it('should apply custom className', () => {
    const { container } = render(<Header className="custom-class" />);
    const headerDiv = container.firstChild as HTMLElement;
    expect(headerDiv.className).toContain('custom-class');
  });

  it('should have proper heading hierarchy', () => {
    render(<Header />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Currency Converter');
  });

  it('should have centered text layout', () => {
    const { container } = render(<Header />);
    const headerDiv = container.firstChild as HTMLElement;
    expect(headerDiv.className).toContain('text-center');
  });

  it('should have responsive text sizing', () => {
    render(<Header />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading.className).toContain('text-4xl');
    expect(heading.className).toContain('sm:text-5xl');
    expect(heading.className).toContain('md:text-6xl');
  });
});
