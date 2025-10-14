'use client';

import { Suspense } from 'react';
import { useExchangeRates } from '@/hooks/useExchangeRates';
import { ConverterForm } from '@/components/ConverterForm';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ConversionHistory } from '@/components/ConversionHistory';

function ConverterContent() {
  const { rates, loading, error } = useExchangeRates();

  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Header />

        {/* Loading State */}
        {loading && (
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            <p className="mt-4 text-gray-600">Loading exchange rates...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 text-center">
              <strong>Error:</strong> {error}
            </p>
          </div>
        )}

        {/* Converter Form */}
        {!loading && <ConverterForm rates={rates} />}

        {/* Conversion History */}
        {!loading && <ConversionHistory />}

        {/* Footer */}
        <Footer />
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    }>
      <ConverterContent />
    </Suspense>
  );
}
