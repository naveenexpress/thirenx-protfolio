import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#050814] px-4 text-center">
      <p className="font-mono text-sm uppercase tracking-widest text-blue-400">404</p>
      <h1 className="mt-3 text-3xl font-bold text-white">Page Not Found</h1>
      <p className="mt-2 max-w-md text-sm text-slate-400">The requested route does not exist.</p>
      <Link to="/" className="btn-primary mt-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </Link>
    </div>
  );
}
