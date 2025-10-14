'use client';

interface FooterProps {
  className?: string;
}

/**
 * Footer component with attribution and info
 */
export function Footer({ className = '' }: FooterProps) {
  return (
    <div className={`mt-12 text-center text-sm text-gray-500 ${className}`}>
      <p>
        Exchange rates are updated hourly. Data provided by Frankfurter API.
      </p>
      <p className="mt-2">
        Built with Next.js 14, TypeScript, and Tailwind CSS
      </p>
    </div>
  );
}
