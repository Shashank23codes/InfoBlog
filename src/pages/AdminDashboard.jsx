import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getPosts, deletePostApi, togglePostStatusApi } from '../lib/api';
import {
    BarChart3, FileText, Users, Eye, Edit, Trash2, Plus,
    Search, ArrowUpRight, Check, AlertCircle, QrCode, Download, X
} from 'lucide-react';
import QRCode from 'react-qr-code';
import { useToast } from '../components/ui/Toast';
import Input from '../components/ui/Input';
import AlertModal from '../components/ui/AlertModal';

export default function AdminDashboard() {
    const navigate = useNavigate();
    const { addToast } = useToast();
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [qrPost, setQrPost] = useState(null);
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {
        const isAdmin = localStorage.getItem('isAdmin');
        if (!isAdmin) {
            navigate('/login');
        } else {
            loadPosts();
        }
    }, [navigate]);

    async function loadPosts() {
        setLoading(true);
        const data = await getPosts();
        setPosts(data || []);
        setLoading(false);
    }

    const handleDelete = async () => {
        if (!deleteId) return;
        try {
            await deletePostApi(deleteId);
            setPosts(posts.filter(p => p.id !== deleteId));
            addToast('Post deleted successfully', 'success');
        } catch (error) {
            console.error(error);
            addToast('Failed to delete post.', 'error');
        }
        setDeleteId(null);
    };

    const downloadQRCode = () => {
        const svg = document.getElementById("admin-qr-code");
        if (!svg) return;

        const svgData = new XMLSerializer().serializeToString(svg);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();
        img.onload = () => {
            canvas.width = img.width + 40; // Add padding
            canvas.height = img.height + 40;
            ctx.fillStyle = "white";
            ctx.fillRect(0, 0, canvas.width, canvas.height); // White background
            ctx.drawImage(img, 20, 20); // Centered
            const pngFile = canvas.toDataURL("image/png");
            const downloadLink = document.createElement("a");
            downloadLink.download = `qr-${qrPost.id}.png`;
            downloadLink.href = pngFile;
            downloadLink.click();
            addToast('QR Code downloaded', 'success');
        };
        img.src = "data:image/svg+xml;base64," + btoa(svgData);
    };

    const toggleStatus = async (id, currentStatus) => {
        try {
            const newStatus = await togglePostStatusApi(id, currentStatus);
            setPosts(posts.map(p => p.id === id ? { ...p, status: newStatus } : p));
            addToast(`Post ${newStatus === 'published' ? 'published' : 'unpublished'}`, 'success');
        } catch (error) {
            console.error(error);
            addToast('Failed to update status', 'error');
        }
    };

    const filteredPosts = posts.filter(post =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.author.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Stats
    const totalViews = posts.reduce((sum, post) => sum + (post.views || 0), 0);
    const activeAuthors = new Set(posts.map(p => p.author)).size;

    return (
        <div className="pt-8 pb-32 animate-in fade-in duration-500 relative">

            <AlertModal
                isOpen={!!deleteId}
                onClose={() => setDeleteId(null)}
                onConfirm={handleDelete}
                title="Delete Post"
                message="Are you sure you want to delete this post? This action cannot be undone."
                confirmText="Yes, Delete"
            />

            {/* QR Modal */}
            {qrPost && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-[#191919] border border-[#2C2C2C] rounded-2xl p-6 w-full max-w-sm shadow-2xl relative animate-in zoom-in-95">
                        <button
                            onClick={() => setQrPost(null)}
                            className="absolute top-4 right-4 text-[#737373] hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <h3 className="text-xl font-bold text-white mb-2">Post QR Code</h3>
                        <p className="text-sm text-[#737373] mb-6 truncate">{qrPost.title}</p>

                        <div className="bg-white p-4 rounded-xl mb-6 mx-auto w-fit">
                            <QRCode
                                id="admin-qr-code"
                                value={`${window.location.origin}/post/${qrPost.id}`}
                                size={160}
                            />
                        </div>

                        <button
                            onClick={downloadQRCode}
                            className="w-full bg-white text-black font-bold py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                        >
                            <Download size={16} /> Download PNG
                        </button>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
                    <p className="text-[#9B9B9B]">Manage your blog content and view performance insights.</p>
                </div>
                <div className="flex items-center gap-4">
                    <Link to="/create">
                        <button className="bg-white text-black px-4 py-2 rounded-full font-semibold hover:bg-gray-200 transition-colors flex items-center gap-2">
                            <Plus size={18} />
                            <span>New Post</span>
                        </button>
                    </Link>
                    <button
                        onClick={() => {
                            localStorage.removeItem('isAdmin');
                            navigate('/login');
                            addToast('Logged out successfully', 'info');
                        }}
                        className="text-[#737373] hover:text-white transition-colors text-sm font-medium"
                    >
                        Logout
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="bg-[#202020] border border-[#2C2C2C] p-6 rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">
                            <FileText size={24} />
                        </div>
                        <span className="text-xs text-green-500 flex items-center gap-1 font-medium bg-green-500/10 px-2 py-1 rounded">
                            <ArrowUpRight size={12} /> +12%
                        </span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{posts.length}</div>
                    <div className="text-sm text-[#737373]">Total Published Posts</div>
                </div>

                <div className="bg-[#202020] border border-[#2C2C2C] p-6 rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-purple-500/10 text-purple-500 rounded-lg">
                            <Eye size={24} />
                        </div>
                        <span className="text-xs text-green-500 flex items-center gap-1 font-medium bg-green-500/10 px-2 py-1 rounded">
                            <ArrowUpRight size={12} /> +24%
                        </span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{totalViews.toLocaleString()}</div>
                    <div className="text-sm text-[#737373]">Total Page Views</div>
                </div>

                <div className="bg-[#202020] border border-[#2C2C2C] p-6 rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-orange-500/10 text-orange-500 rounded-lg">
                            <Users size={24} />
                        </div>
                        <span className="text-xs text-[#737373] flex items-center gap-1 font-medium bg-[#2C2C2C] px-2 py-1 rounded">
                            0%
                        </span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{activeAuthors}</div>
                    <div className="text-sm text-[#737373]">Active Authors</div>
                </div>
            </div>

            {/* Content Management Section */}
            <div className="bg-[#191919] border border-[#2C2C2C] rounded-xl overflow-hidden">
                <div className="p-6 border-b border-[#2C2C2C] flex flex-col md:flex-row items-center justify-between gap-4">
                    <h2 className="text-xl font-bold text-white">Recent Posts</h2>
                    <div className="w-full md:w-64">
                        <Input
                            placeholder="Search posts..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            icon={Search}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#202020] text-[#737373] text-xs uppercase tracking-wider border-b border-[#2C2C2C]">
                                <th className="px-6 py-4 font-medium">Post Title</th>
                                <th className="px-6 py-4 font-medium">Author</th>
                                <th className="px-6 py-4 font-medium">Views</th>
                                <th className="px-6 py-4 font-medium">Date</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#2C2C2C]">
                            {filteredPosts.map(post => (
                                <tr key={post.id} className="hover:bg-[#202020]/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded bg-[#2C2C2C] flex items-center justify-center text-sm overflow-hidden">
                                                {post.icon.startsWith('http') || post.icon.startsWith('blob:') ? (
                                                    <img src={post.icon} alt="" className="w-full h-full object-cover" />
                                                ) : (
                                                    post.icon || '📝'
                                                )}
                                            </div>
                                            <Link to={`/post/${post.id}`} className="font-medium text-white hover:text-blue-400 transition-colors block truncate max-w-[200px] md:max-w-xs">
                                                {post.title}
                                            </Link>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-[#D4D4D4] text-sm">
                                        {post.author}
                                    </td>
                                    <td className="px-6 py-4 text-[#737373] text-sm">
                                        <div className="flex items-center gap-1.5">
                                            <Eye size={14} />
                                            {post.views?.toLocaleString() || 0}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-[#737373] text-sm font-mono">
                                        {post.created_at}
                                    </td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => toggleStatus(post.id, post.status)}
                                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${post.status === 'published'
                                                ? 'bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500/20'
                                                : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20 hover:bg-yellow-500/20'
                                                }`}
                                        >
                                            {post.status === 'published' ? 'Published' : 'Draft'}
                                        </button>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => setQrPost(post)}
                                                className="p-2 text-[#737373] hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors"
                                                title="QR Code"
                                            >
                                                <QrCode size={16} />
                                            </button>
                                            <Link to={`/create?edit=${post.id}`}>
                                                <button className="p-2 text-[#737373] hover:text-white hover:bg-[#2C2C2C] rounded-lg transition-colors" title="Edit">
                                                    <Edit size={16} />
                                                </button>
                                            </Link>
                                            <button
                                                onClick={() => setDeleteId(post.id)}
                                                className="p-2 text-[#737373] hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredPosts.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-[#737373]">
                                        <div className="flex flex-col items-center gap-2">
                                            <AlertCircle size={24} />
                                            <p>No posts found matching your search.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
