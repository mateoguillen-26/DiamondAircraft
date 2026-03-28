import { Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import LoadingSpinner from './components/LoadingSpinner';

// Lazy-loaded pages for code splitting (e-commerce ready)
const Home       = lazy(() => import('./pages/Home'));
const Services   = lazy(() => import('./pages/Services'));
const About      = lazy(() => import('./pages/About'));
const Contact    = lazy(() => import('./pages/Contact'));
const Inventory  = lazy(() => import('./pages/Inventory'));
const NotFound   = lazy(() => import('./pages/NotFound'));

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/"          element={<Home />} />
            <Route path="/services"  element={<Services />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/about"     element={<About />} />
            <Route path="/contact"   element={<Contact />} />
            {/* E-commerce routes — to be implemented */}
            {/* <Route path="/shop"       element={<Shop />} /> */}
            {/* <Route path="/shop/:id"   element={<ProductDetail />} /> */}
            {/* <Route path="/cart"       element={<Cart />} /> */}
            {/* <Route path="/checkout"   element={<Checkout />} /> */}
            <Route path="*"          element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
