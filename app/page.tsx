import type { Metadata } from 'next';
import Homepage from './homepage/page';

export const metadata: Metadata = {
  title: 'Riveo AI | Answer Engine Optimization for Technical Companies',
  description:
    'Riveo AI helps technical companies improve answer engine visibility with crawlable content, llms.txt, structured data, and AI citation readiness.',
  alternates: {
    canonical: '/'
  }
};

export default function Home() {
  return <Homepage />;
}
