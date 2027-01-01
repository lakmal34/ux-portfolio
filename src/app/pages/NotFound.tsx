import { Link } from 'react-router';
import { useEffect } from 'react';

export function NotFound() {
  useEffect(() => { document.title = 'Page not found | Lakmal Kaviratne'; }, []);
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">404</p>
      <h1 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: '"Fraunces", serif' }}>This page could not be found.</h1>
      <p className="text-gray-600 mb-8">The page you are looking for may have moved.</p>
      <Link to="/" className="px-8 py-3 bg-black text-white text-sm hover:bg-gray-800 transition-colors">Back to work</Link>
    </main>
  );
}
