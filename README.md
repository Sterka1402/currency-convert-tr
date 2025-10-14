# Currency Converter App

A modern, responsive currency converter application built with Next.js 14, TypeScript, and Tailwind CSS. Convert between 10 popular currencies with real-time exchange rates.

## Features

- 🌍 **Real-time Exchange Rates**: Fetches live rates from multiple API sources with automatic fallback
- 💱 **10 Popular Currencies**: USD, EUR, GBP, JPY, CAD, AUD, CHF, CNY, INR, MXN
- 🔄 **Automatic Conversion**: Instant conversion as you type
- 🔀 **Currency Swap**: Quickly swap source and target currencies
- � **Conversion History**: View and manage your last 10 conversions with timestamps
- �📱 **Responsive Design**: Works seamlessly on mobile and desktop
- 🔗 **URL State Management**: All conversion parameters persist in URL
- 💾 **LocalStorage**: Automatic saving of conversion history
- ⚡ **Fast Performance**: 1-hour caching for exchange rates
- 🧪 **Comprehensive Testing**: 94 tests with full coverage
- ♿ **Accessible**: Proper ARIA labels and semantic HTML

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Testing**: Jest + React Testing Library
- **API**: Frankfurter API (with fallback sources)

## Project Structure

```
currency-convert-tr/
├── app/
│   ├── api/
│   │   └── rates/
│   │       ├── route.ts          # Exchange rates API endpoint
│   │       └── route.test.ts     # API route tests
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/
│   ├── AmountInput.tsx           # Amount input with validation
│   ├── AmountInput.test.tsx      # AmountInput tests
│   ├── CurrencySelect.tsx        # Currency dropdown
│   ├── CurrencySelect.test.tsx   # CurrencySelect tests
│   ├── SwapButton.tsx            # Currency swap button
│   ├── SwapButton.test.tsx       # SwapButton tests
│   ├── ConversionResult.tsx      # Result display
│   ├── ConversionResult.test.tsx # ConversionResult tests
│   ├── ConverterForm.tsx         # Main form orchestrator
│   ├── ConversionHistory.tsx     # History display component
│   ├── ConversionHistory.test.tsx # History tests
│   ├── Header.tsx                # Page header component
│   ├── Header.test.tsx           # Header tests
│   ├── Footer.tsx                # Page footer component
│   └── Footer.test.tsx           # Footer tests
├── hooks/
│   ├── useExchangeRates.ts       # API integration hook
│   └── useConverter.ts           # Conversion logic hook
├── types/
│   └── index.ts                  # TypeScript type definitions
├── utils/
│   ├── currency.ts               # Currency utilities
│   ├── currency.test.ts          # Currency utils tests
│   ├── storage.ts                # LocalStorage utilities
│   └── storage.test.ts           # Storage utils tests
├── jest.config.js                # Jest configuration
├── jest.setup.js                 # Jest setup file
├── next.config.js                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Project dependencies
```

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd currency-convert-tr
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm test             # Run tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Generate coverage report
```

## Usage

1. **Enter Amount**: Type the amount you want to convert in the input field
2. **Select Currencies**: Choose your source and target currencies from the dropdowns
3. **View Result**: The conversion happens automatically as you type
4. **Swap Currencies**: Click the swap button between the currency selectors to switch them
5. **View History**: Scroll down to see your recent conversions
6. **Manage History**: Expand to see all 10 items or clear history with one click

### URL Parameters

The app uses URL parameters to maintain state:
- `amount`: The amount to convert (e.g., `?amount=100`)
- `from`: Source currency code (e.g., `&from=USD`)
- `to`: Target currency code (e.g., `&to=EUR`)

Example: `http://localhost:3000?amount=100&from=USD&to=EUR`

## API Integration

### Exchange Rates API

The app fetches exchange rates from multiple sources with automatic fallback:

1. **Primary**: Frankfurter API (`https://api.frankfurter.app`)
2. **Fallback**: ExchangeRate-API (`https://api.exchangerate-api.com`)
3. **Mock Data**: Built-in rates when all APIs fail

### Caching Strategy

- **Server-side**: 1-hour cache (3600 seconds) with Next.js revalidate
- **HTTP Cache**: Public caching with stale-while-revalidate
- **Timeout**: 10-second timeout per API request

## Testing

### Run Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Test Coverage

The project includes comprehensive tests for:
- ✅ All components (AmountInput, CurrencySelect, SwapButton, ConversionResult, Header, Footer, ConversionHistory)
- ✅ Custom hooks (useExchangeRates, useConverter)
- ✅ Utility functions (currency, storage)
- ✅ API routes (/api/rates)

**Total: 94 tests passing** 🎉

## Architecture

### Component Structure

```
page.tsx
├── Header (title + description)
└── ConverterForm (orchestrator)
    ├── AmountInput (validation + formatting)
    ├── CurrencySelect (dropdown logic) × 2
    ├── SwapButton (currency switching)
    └── ConversionResult (display formatting)
├── ConversionHistory (history display)
    └── History items with expand/collapse
└── Footer (attribution + info)
```

### Data Flow

1. **useExchangeRates**: Fetches exchange rates from API on mount
2. **useConverter**: Manages conversion state and business logic
3. **URL State**: Syncs state with URL parameters using useSearchParams
4. **LocalStorage**: Saves conversion history (FIFO, max 10 items)

### Conversion Formula

The app uses USD as the base currency:

```typescript
convertedAmount = (amount / fromRate) * toRate
```

Example: Convert 100 EUR to GBP
- EUR rate: 0.92 (per USD)
- GBP rate: 0.79 (per USD)
- Result: (100 / 0.92) × 0.79 = 85.87 GBP

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Error Handling

The app handles various error scenarios:
- ❌ API failures → Falls back to alternative sources or mock data
- ❌ Network timeouts → 10-second timeout with fallback
- ❌ Invalid input → Real-time validation with error messages
- ❌ LocalStorage errors → Graceful degradation (quota exceeded, privacy mode)

## Performance

- ⚡ API caching: 1-hour server-side cache
- ⚡ Client-side memoization: useCallback for stable functions
- ⚡ Lazy loading: Code splitting with Next.js App Router
- ⚡ Optimistic updates: Instant UI feedback

## Accessibility

- ♿ Semantic HTML elements
- ♿ ARIA labels and roles
- ♿ Keyboard navigation support
- ♿ Error announcements with role="alert"
- ♿ Focus management

## License

This project is licensed under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Acknowledgments

- Exchange rates provided by [Frankfurter API](https://www.frankfurter.app/)
- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
