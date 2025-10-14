'use client';

interface HeaderProps {
  className?: string;
}

/**
 * Header component with app title and description
 */
export function Header({ className = '' }: HeaderProps) {
  return (
    <div className={`text-center mb-12 ${className}`}>
      <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
        Currency Converter
      </h1>
      <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
        Convert between currencies with real-time exchange rates
      </p>
    </div>
  );
}
