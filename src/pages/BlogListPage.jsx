import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../lib/api';
import { Search, Calendar, Tag as TagIcon, X, Eye, Loader2 } from 'lucide-react';

export default function BlogListPage() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTag, setSelectedTag] = useState(null);

    useEffect(() => {
        async function fetchPosts() {
            setLoading(true);
            const data = await getPosts();
            setPosts(data || []);
            setLoading(false);
        }
        fetchPosts();
    }, []);

    // Get unique tags from all posts
    const allTags = [...new Set(posts.flatMap(post => post.tags || []))];

    // Filter posts
    const filteredPosts = posts
        .filter(post => post.status === 'published')
        .filter(post => {
            const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (post.content || '').toLowerCase().includes(searchQuery.toLowerCase());
            const matchesTag = selectedTag ? post.tags.includes(selectedTag) : true;
            return matchesSearch && matchesTag;
        });

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="animate-spin text-blue-500" size={48} />
            </div>
        );
    }

    return (
        <div className="pt-8 pb-32 animate-in fade-in duration-500">
            {/* Header Section */}
            <div className="mb-12 text-center md:text-left">
                <h1 className="text-5xl font-bold mb-4 text-white tracking-tight">Blog</h1>
                <p className="text-[#9B9B9B] text-lg max-w-2xl">
                    Thoughts, tutorials, and insights on development, design, and everything in between.
                </p>
            </div>

            {/* Search and Filter Section */}
            <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
                {/* Search Bar */}
                <div className="relative w-full md:w-96 group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search size={18} className="text-[#737373] group-focus-within:text-white transition-colors" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search posts..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="block w-full pl-10 pr-3 py-2.5 border border-[#2C2C2C] rounded-lg leading-5 bg-[#202020] text-gray-300 placeholder-gray-500 focus:outline-none focus:bg-[#252525] focus:border-[#3F3F3F] focus:placeholder-gray-400 focus:text-white sm:text-sm transition-all shadow-sm"
                    />
                </div>

                {/* Tag Cloud */}
                <div className="flex flex-wrap gap-2 justify-center md:justify-end">
                    <button
                        onClick={() => setSelectedTag(null)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${!selectedTag ? 'bg-white text-black' : 'bg-[#2C2C2C] text-[#A3A3A3] hover:bg-[#333] hover:text-white'}`}
                    >
                        All
                    </button>
                    {allTags.map(tag => (
                        <button
                            key={tag}
                            onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border border-transparent ${selectedTag === tag ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'bg-[#2C2C2C] text-[#A3A3A3] hover:bg-[#333] hover:text-white'}`}
                        >
                            {tag}
                        </button>
                    ))}
                </div>
            </div>

            {/* Posts Grid */}
            {filteredPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPosts.map((post) => (
                        <Link
                            key={post.id}
                            to={`/post/${post.id}`}
                            className="group flex flex-col bg-[#202020] border border-[#2C2C2C] rounded-xl overflow-hidden transition-all duration-300 hover:border-[#404040] hover:shadow-xl hover:shadow-black/20 hover:-translate-y-1 h-full"
                        >
                            {/* Cover Image Area */}
                            <div className="h-48 overflow-hidden bg-[#2C2C2C] relative">
                                {post.coverImage ? (
                                    <img
                                        src={post.coverImage}
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#2C2C2C] to-[#202020]">
                                        <span className="text-6xl select-none opacity-50 grayscale group-hover:grayscale-0 transition-all duration-300 transform scale-90 group-hover:scale-100">{post.icon}</span>
                                    </div>
                                )}
                            </div>

                            {/* Content Area */}
                            <div className="flex-1 p-5 flex flex-col">
                                <div className="mb-3 flex items-center gap-2 text-xs text-[#737373]">
                                    <span className="flex items-center gap-1">
                                        <Calendar size={12} />
                                        {post.created_at ? new Date(post.created_at).toLocaleDateString() : 'Unknown Date'}
                                    </span>
                                    <span>•</span>
                                    <span className="flex items-center gap-1">
                                        <Eye size={12} />
                                        {(post.views || 0).toLocaleString()}
                                    </span>
                                </div>

                                <h2 className="text-xl font-bold text-[#E5E5E5] group-hover:text-white mb-2 leading-tight">
                                    {/* Icon if no cover image, inline */}
                                    {!post.coverImage && (
                                        <span className="mr-2 inline-block align-middle">
                                            {post.icon && (post.icon.startsWith('http') || post.icon.startsWith('blob:')) ? (
                                                <img src={post.icon} alt="" className="w-6 h-6 object-cover rounded" />
                                            ) : (
                                                post.icon
                                            )}
                                        </span>
                                    )}
                                    {post.title}
                                </h2>

                                <p className="text-[#9B9B9B] text-sm line-clamp-3 mb-4 flex-1">
                                    {/* Strip HTML for preview */}
                                    {post.content ? post.content.replace(/<[^>]*>?/gm, '').substring(0, 120) : ''}...
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-[#2C2C2C]">
                                    {post.tags && post.tags.slice(0, 3).map(tag => (
                                        <span key={tag} className="text-[10px] font-medium px-2 py-1 rounded bg-[#2C2C2C] text-[#A3A3A3] group-hover:bg-[#333] transition-colors">
                                            #{tag}
                                        </span>
                                    ))}
                                    {post.tags && post.tags.length > 3 && (
                                        <span className="text-[10px] font-medium px-2 py-1 rounded bg-[#2C2C2C] text-[#A3A3A3]">
                                            +{post.tags.length - 3}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 text-[#737373]">
                    <div className="mb-4 text-4xl">🔍</div>
                    <p className="text-lg">No posts found matching your search.</p>
                    <button
                        onClick={() => { setSearchQuery(''); setSelectedTag(null) }}
                        className="mt-4 text-sm text-blue-400 hover:text-blue-300 hover:underline"
                    >
                        Clear filters
                    </button>
                </div>
            )}
        </div>
    )
}
