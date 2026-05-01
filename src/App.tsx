/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

const HomePage = lazy(() => import('./pages/HomePage'));
const CollectionPage = lazy(() => import('./pages/CollectionPage'));
const ProductPage = lazy(() => import('./pages/ProductPage'));
const BrandStoryPage = lazy(() => import('./pages/BrandStoryPage'));
const JournalPage = lazy(() => import('./pages/JournalPage'));
const ArticlePage = lazy(() => import('./pages/ArticlePage'));
const InquiryPage = lazy(() => import('./pages/InquiryPage'));

const Loader = () => (
  <div className="min-h-screen bg-sand flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-t-2 border-forest animate-spin"></div>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen font-sans bg-sand text-ink selection:bg-pine selection:text-sand">
        <Navigation />
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/collection" element={<CollectionPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/inquire" element={<InquiryPage />} />
            <Route path="/inquire/:id" element={<InquiryPage />} />
            <Route path="/story" element={<BrandStoryPage />} />
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/journal/:id" element={<ArticlePage />} />
          </Routes>
        </Suspense>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

