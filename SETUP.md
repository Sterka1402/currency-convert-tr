# Quick Setup Guide

This guide will help you get the Currency Converter App up and running quickly.

## Prerequisites

- Node.js 18.x or later
- npm (comes with Node.js)

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

This will install all required dependencies including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Jest and Testing Library

### 2. Run Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### 3. Run Tests

```bash
npm test
```

To run tests in watch mode:

```bash
npm run test:watch
```

To generate coverage report:

```bash
npm run test:coverage
```

### 4. Build for Production

```bash
npm run build
```

### 5. Start Production Server

```bash
npm run start
```

## Troubleshooting

### Issue: TypeScript errors during development

**Solution**: Run `npm install` again to ensure all type definitions are properly installed.

### Issue: Build fails with Google Fonts error

**Solution**: This has been fixed in the current version. The app now uses system fonts.

### Issue: Tests failing

**Solution**: 
1. Clear Jest cache: `npm test -- --clearCache`
2. Run `npm install` to ensure all dependencies are installed
3. Check that you're using Node.js 18.x or later

### Issue: Port 3000 is already in use

**Solution**: Either:
- Stop the process using port 3000
- Or specify a different port: `npm run dev -- -p 3001`

### Issue: API rate limit errors

**Solution**: The app has built-in fallback mechanisms:
- Primary API: Frankfurter
- Fallback API: ExchangeRate-API
- Mock data: If both APIs fail

## Project Structure Overview

```
currency-convert-tr/
├── app/                  # Next.js App Router
│   ├── api/rates/       # Exchange rates API
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/          # React components
├── hooks/              # Custom React hooks
├── types/              # TypeScript types
├── utils/              # Utility functions
└── Config files
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate test coverage report |

## Features to Test

1. **Currency Conversion**
   - Enter an amount in the input field
   - Select source currency
   - Select target currency
   - See instant conversion results

2. **Currency Swap**
   - Click the swap button between currency selectors
   - Currencies should swap positions

3. **URL State**
   - Make a conversion
   - Copy the URL
   - Paste in a new tab
   - The conversion state should be preserved

4. **Input Validation**
   - Try entering negative numbers
   - Try entering zero
   - Try entering non-numeric values
   - Validation errors should appear

5. **Error Handling**
   - The app works even if APIs are unavailable
   - Graceful fallback to mock data

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Review [CHANGELOG.md](CHANGELOG.md) for version history
- Check out the test files to understand component behavior
- Customize currencies in `utils/currency.ts`
- Adjust cache duration in `app/api/rates/route.ts`

## Support

If you encounter any issues not covered here, please:
1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure you're using a supported Node.js version
4. Review the test files for expected behavior

---

**Enjoy using the Currency Converter App!** 🎉
