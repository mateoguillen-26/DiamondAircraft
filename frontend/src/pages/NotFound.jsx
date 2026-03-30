import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center text-center px-4 pt-24">
      <div>
        <p className="text-sky-brand text-8xl font-black mb-4">404</p>
        <h1 className="text-white text-3xl font-bold mb-4">Page not found</h1>
        <p className="text-gray-400 mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn-primary">Return Home</Link>
      </div>
    </div>
  );
}
