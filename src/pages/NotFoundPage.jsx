import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
            <h1 className="text-[120px] font-bold text-[#2C2C2C] leading-none select-none">404</h1>
            <div className="absolute mt-[-40px]">
                <h2 className="text-3xl font-bold text-white mb-2">Page not found</h2>
                <p className="text-[#737373] mb-8">Sorry, we couldn't find the page you're looking for.</p>

                <div className="flex gap-4 justify-center">
                    <Link
                        to="/"
                        className="flex items-center gap-2 px-6 py-2 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition-colors"
                    >
                        <Home size={18} />
                        Go Home
                    </Link>
                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center gap-2 px-6 py-2 bg-[#2C2C2C] text-white rounded-full font-medium hover:bg-[#3F3F3F] transition-colors"
                    >
                        <ArrowLeft size={18} />
                        Go Back
                    </button>
                </div>
            </div>
        </div>
    );
}
