import { Link } from 'react-router-dom'
import { FileText, Home, Search, Settings, Plus } from 'lucide-react'

export default function Layout({ children }) {
    return (
        <div className="min-h-screen bg-[#191919] text-[#D4D4D4] font-sans selection:bg-blue-500/30">
            {/* Top Navigation */}
            <nav className="sticky top-0 z-50 bg-[#191919]/80 backdrop-blur-sm border-b border-[#2C2C2C]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                        <div className="w-8 h-8 bg-orange-500 rounded-lg text-sm flex items-center justify-center text-white font-bold shadow-lg shadow-orange-500/20">S</div>
                        <span className="font-bold text-xl text-white tracking-tight">Shashank's Blog</span>
                    </Link>

                    <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                        <Link to="/" className="text-white">Home</Link>
                        <a href="#" className="hidden text-[#9B9B9B] hover:text-white transition-colors">About</a>
                        <Link to="/admin" className="text-[#9B9B9B] hover:text-white transition-colors">Admin</Link>
                        <a href="#" className="hidden text-[#9B9B9B] hover:text-white transition-colors">Contact</a>
                        <Link to="/create">
                            <button className="bg-white text-black px-4 py-2 rounded-full font-semibold hover:bg-gray-200 transition-colors flex items-center gap-2">
                                <Plus size={16} />
                                <span>Write</span>
                            </button>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 w-full relative">
                <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-3.5rem)]">
                    {children}
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-[#2C2C2C] py-8 bg-[#191919]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#737373]">
                    <div>
                        © {new Date().getFullYear()} Shashank's Blog. All rights reserved.
                    </div>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                    </div>
                </div>
            </footer>
        </div>
    )
}
