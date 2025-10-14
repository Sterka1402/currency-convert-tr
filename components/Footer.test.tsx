import { render, screen } from '@testing-library/react';
import { Footer } from './Footer';

describe('Footer', () => {
  it('should render exchange rate update info', () => {
    render(<Footer />);
    expect(screen.getByText(/Exchange rates are updated hourly/i)).toBeInTheDocument();
  });

  it('should mention Frankfurter API', () => {
    render(<Footer />);
    expect(screen.getByText(/Frankfurter API/i)).toBeInTheDocument();
  });

  it('should show tech stack information', () => {
    render(<Footer />);
    expect(screen.getByText(/Built with Next.js 14, TypeScript, and Tailwind CSS/i)).toBeInTheDocument();
  });

  it('should apply custom className', () => {
    const { container } = render(<Footer className="custom-footer" />);
    const footerDiv = container.firstChild as HTMLElement;
    expect(footerDiv.className).toContain('custom-footer');
  });

  it('should have centered text layout', () => {
    const { container } = render(<Footer />);
    const footerDiv = container.firstChild as HTMLElement;
    expect(footerDiv.className).toContain('text-center');
  });

  it('should have proper text styling', () => {
    const { container } = render(<Footer />);
    const footerDiv = container.firstChild as HTMLElement;
    expect(footerDiv.className).toContain('text-sm');
    expect(footerDiv.className).toContain('text-gray-500');
  });

  it('should render two paragraphs', () => {
    const { container } = render(<Footer />);
    const paragraphs = container.querySelectorAll('p');
    expect(paragraphs).toHaveLength(2);
  });
});
