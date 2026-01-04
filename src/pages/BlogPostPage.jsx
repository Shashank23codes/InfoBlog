import { useParams, Link } from 'react-router-dom'
import { getPost, incrementViewCount } from '../lib/api'
import { format } from 'date-fns'
import { Calendar, User, Tag, Share2, Copy, X, Download, Twitter, Facebook, Linkedin, MessageCircle, Eye, Loader2 } from 'lucide-react'
import { useState, useEffect } from 'react'
import QRCode from 'react-qr-code'

export default function BlogPostPage() {
    const { id } = useParams()
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showShare, setShowShare] = useState(false)
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        // Scroll to top on load
        window.scrollTo(0, 0);

        async function loadPost() {
            setLoading(true);
            const data = await getPost(id);
            if (data) {
                setPost(data);
                // Increment view count in DB
                incrementViewCount(id);
            }
            setLoading(false);
        }
        loadPost();
    }, [id]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <Loader2 className="animate-spin text-blue-500" size={48} />
            </div>
        )
    }

    if (!post) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
                <h1 className="text-4xl font-bold mb-4">Post not found</h1>
                <Link to="/" className="text-blue-500 hover:underline">Return to Home</Link>
            </div>
        )
    }

    const shareUrl = window.location.href;
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedTitle = encodeURIComponent(post ? post.title : 'Check out this post');

    const copyToClipboard = () => {
        navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const downloadQRCode = () => {
        const svg = document.getElementById("post-qr-code");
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
            downloadLink.download = `qr-${id}.png`;
            downloadLink.href = pngFile;
            downloadLink.click();
        };
        img.src = "data:image/svg+xml;base64," + btoa(svgData);
    };

    return (
        <div className="pt-8 pb-32 animate-in fade-in duration-500 max-w-4xl mx-auto relative">
            {/* ... rest of the component ... */}

            {/* Share Modal */}
            {showShare && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-[#191919] border border-[#2C2C2C] rounded-2xl p-6 w-full max-w-sm shadow-2xl relative">
                        <button
                            onClick={() => setShowShare(false)}
                            className="absolute top-4 right-4 text-[#737373] hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <h3 className="text-xl font-bold text-white mb-6">Share this post</h3>

                        {/* Social Icons */}
                        <div className="flex gap-4 justify-center mb-8">
                            <a href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="p-3 bg-[#202020] hover:bg-[#1DA1F2] hover:text-white rounded-full transition-colors text-[#737373]" title="Share on Twitter">
                                <Twitter size={20} />
                            </a>
                            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="p-3 bg-[#202020] hover:bg-[#4267B2] hover:text-white rounded-full transition-colors text-[#737373]" title="Share on Facebook">
                                <Facebook size={20} />
                            </a>
                            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="p-3 bg-[#202020] hover:bg-[#0077b5] hover:text-white rounded-full transition-colors text-[#737373]" title="Share on LinkedIn">
                                <Linkedin size={20} />
                            </a>
                            <a href={`https://wa.me/?text=${encodedTitle} ${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="p-3 bg-[#202020] hover:bg-[#25D366] hover:text-white rounded-full transition-colors text-[#737373]" title="Share on WhatsApp">
                                <MessageCircle size={20} />
                            </a>
                        </div>

                        {/* Meta Info */}
                        <div className="flex flex-wrap items-center gap-4 text-sm text-[#9B9B9B] mb-8">
                            <span className="flex items-center gap-1.5">
                                <Calendar size={16} />
                                {post.created_at}
                            </span>
                            <span className="hidden sm:inline">•</span>
                            <span className="flex items-center gap-1.5">
                                <User size={16} />
                                {post.author}
                            </span>
                            <span className="hidden sm:inline">•</span>
                            <span className="flex items-center gap-1.5 text-[#D4D4D4]">
                                <Eye size={16} />
                                {(post.views || 0).toLocaleString()} views
                            </span>
                            {post.tags.map(tag => (
                                <span key={tag} className="flex items-center gap-1 bg-[#2C2C2C] px-2 py-1 rounded text-xs text-[#D4D4D4]">
                                    <Tag size={12} />
                                    {tag}
                                </span>
                            ))}
                        </div>
                        {/* QR Code */}
                        <div className="flex flex-col items-center gap-3 mb-8">
                            <div className="bg-white p-4 rounded-xl">
                                <QRCode id="post-qr-code" value={shareUrl} size={160} />
                            </div>
                            <button onClick={downloadQRCode} className="text-sm text-[#737373] hover:text-white flex items-center gap-2 transition-colors hover:underline">
                                <Download size={14} /> Download QR Code
                            </button>
                        </div>

                        {/* Copy Link */}
                        <div className="flex items-center gap-2 bg-[#202020] p-2 pr-2 rounded-lg border border-[#2C2C2C]">
                            <input
                                type="text"
                                readOnly
                                value={shareUrl}
                                className="bg-transparent text-[#737373] text-sm w-full outline-none px-2"
                            />
                            <button
                                onClick={copyToClipboard}
                                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${copied ? 'bg-green-500/20 text-green-500' : 'bg-[#2C2C2C] hover:bg-[#3F3F3F] text-white'}`}
                            >
                                {copied ? 'Copied!' : <Copy size={16} />}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex items-center justify-between mb-8">
                <Link to="/" className="inline-flex items-center gap-2 text-[#737373] hover:text-white transition-colors">
                    ← Back to Blog
                </Link>
                <button
                    onClick={() => setShowShare(true)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#202020] hover:bg-[#2C2C2C] text-[#D4D4D4] hover:text-white transition-colors border border-[#2C2C2C]"
                >
                    <Share2 size={16} />
                    <span className="text-sm font-medium">Share</span>
                </button>
            </div>
            {/* Cover Image */}
            {post.coverImage && (
                <div className="relative w-full mb-12 h-64 overflow-hidden rounded-b-lg">
                    <img src={post.coverImage} alt="Cover" className="w-full h-full object-cover" />
                </div>
            )}

            {/* Icon */}
            <div className="text-[78px] leading-none mb-4 select-none hover:bg-[#2C2C2C] rounded-lg w-fit p-2 -ml-2 transition-colors cursor-pointer">
                {post.icon.startsWith('http') || post.icon.startsWith('blob:') ? (
                    <img src={post.icon} alt="" className="w-24 h-24 object-cover rounded-xl" />
                ) : (
                    post.icon
                )}
            </div>

            {/* Title */}
            <h1 className="text-4xl font-bold mb-6 text-white leading-tight break-words">
                {post.title}
            </h1>

            {/* Meta Properties */}
            <div className="flex flex-col gap-2 mb-8 text-[#737373] text-sm font-medium">
                <div className="flex items-center gap-2 group">
                    <span className="w-24 group-hover:text-[#9B9B9B] transition-colors">Created by</span>
                    <div className="flex items-center gap-1.5 text-white/90 cursor-pointer hover:bg-[#2C2C2C] px-1 py-0.5 rounded -ml-1">
                        <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center text-[10px] text-white">
                            {post.author.charAt(0)}
                        </div>
                        <span>{post.author}</span>
                    </div>
                </div>
                <div className="flex items-center gap-2 group">
                    <span className="w-24 group-hover:text-[#9B9B9B] transition-colors">Date Created</span>
                    <span className="text-white/90 hover:bg-[#2C2C2C] px-1 py-0.5 rounded -ml-1 cursor-pointer">{post.created_at}</span>
                </div>
                <div className="flex items-center gap-2 group">
                    <span className="w-24 group-hover:text-[#9B9B9B] transition-colors">Views</span>
                    <span className="text-white/90 hover:bg-[#2C2C2C] px-1 py-0.5 rounded -ml-1 cursor-pointer flex items-center gap-1.5">
                        <Eye size={14} className="text-[#737373]" />
                        {(post.views || 0).toLocaleString()} times
                    </span>
                </div>
                <div className="flex items-center gap-2 group">
                    <span className="w-24 group-hover:text-[#9B9B9B] transition-colors">Tags</span>
                    <div className="flex gap-1">
                        {post.tags.map(tag => (
                            <span key={tag} className="bg-[#2C2C2C] text-white/80 px-1.5 py-0.5 rounded text-xs hover:bg-[#3F3F3F] cursor-pointer transition-colors">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="h-[1px] bg-[#2C2C2C] w-full mb-8"></div>

            {/* Content */}
            <div className="space-y-4 text-[#D4D4D4] leading-relaxed text-lg font-normal article-content">
                <div dangerouslySetInnerHTML={{ __html: post.content }} />
            </div>

            <style jsx>{`
                .article-content h2 {
                    font-size: 1.5rem;
                    font-weight: 600;
                    color: white;
                    margin-top: 2rem;
                    margin-bottom: 0.5rem;
                }
                .article-content p {
                    margin-bottom: 1rem;
                }
                .article-content ul {
                    list-style-type: disc;
                    padding-left: 1.5rem;
                    margin-bottom: 1rem;
                }
                .article-content img {
                    width: 100%;
                    border-radius: 0.5rem;
                    margin: 1.5rem 0;
                }
                .article-content iframe, .article-content video {
                    width: 100%;
                    aspect-ratio: 16 / 9;
                    border-radius: 0.5rem;
                    margin: 1.5rem 0;
                }
                .article-content a {
                    color: #3b82f6;
                    text-decoration: underline;
                    text-underline-offset: 4px;
                }
                .article-content blockquote {
                    border-left: 4px solid #3b82f6;
                    padding-left: 1rem;
                    font-style: italic;
                    color: #a3a3a3;
                    margin: 1.5rem 0;
                }
            `}</style>
        </div>
    )
}
