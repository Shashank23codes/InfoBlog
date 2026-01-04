import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';

export default function AdminLoginPage() {
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Since we don't have a real backend auth yet, we'll use a hardcoded demo password
        // In a real app, this would be a Supabase auth call
        if (password === 'admin123') {
            // Set a simple flag in localStorage to simulate session
            localStorage.setItem('isAdmin', 'true');
            navigate('/admin');
        } else {
            setError('Invalid password');
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center animate-in fade-in duration-500">
            <div className="w-full max-w-md p-8 bg-[#202020] border border-[#2C2C2C] rounded-2xl shadow-2xl">
                <div className="flex justify-center mb-6">
                    <div className="p-3 bg-[#2C2C2C] rounded-full text-white">
                        <Lock size={24} />
                    </div>
                </div>

                <h1 className="text-2xl font-bold text-white text-center mb-2">Admin Access</h1>
                <p className="text-[#737373] text-center mb-8">Enter the secure password to continue.</p>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setError('');
                            }}
                            className="w-full bg-[#191919] border border-[#2C2C2C] text-white px-4 py-3 rounded-lg outline-none focus:border-blue-500 transition-colors"
                        />
                    </div>

                    {error && (
                        <div className="text-red-500 text-sm text-center font-medium bg-red-500/10 py-2 rounded">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                        Login to Dashboard
                    </button>
                </form>

                <div className="mt-6 text-center text-xs text-[#505050]">
                    Hint: password is "admin123"
                </div>
            </div>
        </div>
    )
}
