import '../styles/globals.css';
import type { Metadata } from 'next';
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EliteAIAgent from '../components/EliteAIAgent';
import ErrorBoundary from '../components/ErrorBoundary';
import PerformanceMonitor from '../components/PerformanceMonitor';
import GlobalErrorBoundary from '../components/GlobalErrorBoundary';

export const metadata: Metadata = {
  title: 'CoEngineer - Professional Software Engineering Consultancy',
  description: 'Transform your ideas into reality with cutting-edge software solutions. Expert development, consulting, and system integration services.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">
        <GlobalErrorBoundary>
          <PerformanceMonitor>
            <ErrorBoundary>
              <Navbar />
              <main className="flex-grow">{children}</main>
              <Footer />
              <EliteAIAgent />
            </ErrorBoundary>
          </PerformanceMonitor>
        </GlobalErrorBoundary>
      </body>
    </html>
  );
}
