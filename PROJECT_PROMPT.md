Currency Converter App - Project Prompt (Improved)

Create a complete Currency Converter App from scratch using Next.js and TypeScript.
 
Technical Requirements
Next.js 14 (App Router) with latest version
TypeScript for type safety
Tailwind CSS for styling (utility-first approach)
Node.js server-side implementation
Responsive design (mobile and desktop)
Component architecture: Divide big components into small, reusable components
Unit testing: Create comprehensive unit tests for Next.js app using Jest and React Testing Library
Project Structure
app - Next.js App Router structure
route.ts - API endpoint for exchange rates
components - Reusable UI components with co-located tests (component.tsx + component.test.tsx)
hooks - Custom React hooks
utils - Helper functions including currency and storage utilities
types - TypeScript interfaces and types
Standard Next.js configuration files (next.config.js, tailwind.config.ts, jest.config.js, etc.)
Core Architecture
Data Flow Pattern
Custom Hooks: useExchangeRates (API integration) + useConverter (business logic)
Component Composition: Small, focused components composed in ConverterForm and page.tsx
State Management: URL-first with useSearchParams - all conversion state persists in URL parameters
API Layer: Single /api/rates endpoint with multiple fallback sources and 1-hour caching
Component Structure
 
ConverterForm (orchestrator)
├── AmountInput (validation + formatting)
├── CurrencySelect (dropdown logic)
├── SwapButton (currency switching)
└── ConversionResult (display formatting)
Core Features
1. API Integration
Primary Source: Uses frankfurter.app API for real-time exchange rates (free, no authentication required)
Fallback Strategy: Multiple API sources with automatic failover to ensure reliability
Mock Data Fallback: Built-in mock rates for development and when all APIs are unavailable
SSL/Fetch Handling: Proper Node.js fetch implementation with custom User-Agent headers
Timeout Management: 10-second timeout per API request to prevent hanging
Caching Strategy: 1-hour server-side caching with Next.js revalidate (3600 seconds)
Error Handling: Comprehensive error logging and graceful degradation
Response Format: Standardized JSON response with success/error states and timestamps
2. Currency Conversion
Client-side conversion with proper decimal handling
Support for 10 popular currencies (defined in currency.ts)
Base currency is always USD. Convert via: amount / fromRate * toRate
3. User Interface
Clean, modern design with Tailwind CSS
Amount input with validation, validation feedback under the field
Source/target currency dropdowns
Automatic conversion on input or selection change (no manual refresh button)
Result display with formatted amounts and exchange rate
Error messages for invalid inputs and API failures
Layout Requirements:
Amount and both currency selectors must be on the same row
Swap button should be between the currency dropdowns
4. URL State Management
All conversion parameters sync to URL using useSearchParams:
 
Amount, source currency, and target currency stored in URL parameters
State initializes from URL parameters on component mount
Changes to conversion inputs update the URL immediately
5. Storage Pattern
LocalStorage utilities for conversion history:
 
History limited to 10 items (FIFO)
Timestamps for chronological ordering
Error handling for storage quota/privacy mode
Testing
Testing Framework: Jest + React Testing Library
Test Coverage Goals: All components, hooks, and API routes
Mocking Strategy: Global fetch mocking for API routes (not MSW)
Test File Organization: Tests co-located with source files (component.tsx + component.test.tsx)
Test Environment: Node.js environment for API route testing
Testing Patterns
 
// Component testing pattern
const defaultProps = {  /* full props object */};
beforeEach(() => jest.clearAllMocks());
// API testing with fetch mocking
global.fetch = jest.fn();
(global.fetch as jest.Mock).mockResolvedValueOnce({  ok: true,  json: async () => mockData,});
Error Handling
Client input validation with user feedback
API error handling with multiple fallback sources
Graceful degradation when services are unavailable
Timeout handling for slow connections
Deliverables
1. Complete application code:
All source files organized in proper Next.js structure
Well-commented TypeScript code
Proper error handling throughout
2. Documentation:
README.md with setup instructions and features
CHANGELOG.md for version history
Implementation Notes
Use 'use client' directive for interactive components
Ensure the application works without requiring additional configuration
Address common issues like SSL certificate problems when fetching from external APIs
Follow the Tailwind utility-first approach for styling
