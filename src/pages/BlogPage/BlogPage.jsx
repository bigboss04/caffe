import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ChevronRight, Search } from 'lucide-react';
import { BLOG_POSTS } from '../../data/products';
import { formatDate as fmtDate } from '../../utils/helpers';
import './BlogPage.css';

const CATEGORIES = ['Tất cả', 'Kiến thức cà phê', 'Sản phẩm', 'Hướng dẫn', 'Tin tức'];

// Extend blog posts with more content for a fuller blog page
const ALL_POSTS = [
    ...BLOG_POSTS,
    {
        id: 4,
        title: 'Mứt gừng Phú Yên – Cách làm thủ công truyền thống',
        slug: 'mut-gung-phu-yen-cach-lam',
        excerpt: 'Đằng sau mỗi hũ mứt gừng là cả một quy trình thủ công tỉ mỉ. Từ khâu chọn gừng tươi, đến luộc, phơi và sên đường — tất cả đều làm bằng tay.',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop',
        category: 'Sản phẩm',
        date: '2026-02-10',
        readTime: '7 phút đọc',
    },
    {
        id: 5,
        title: 'Cold Brew – Xu hướng cà phê uống lạnh không thể bỏ qua',
        slug: 'cold-brew-huong-dan',
        excerpt: 'Cold Brew đang chiếm lĩnh thị trường đồ uống. Tìm hiểu cách ủ cà phê lạnh đúng chuẩn tại nhà với tỷ lệ và thời gian hoàn hảo.',
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=400&fit=crop',
        category: 'Hướng dẫn',
        date: '2026-02-15',
        readTime: '5 phút đọc',
    },
    {
        id: 6,
        title: 'Sự khác biệt giữa tiêu đen, tiêu xanh và tiêu trắng',
        slug: 'su-khac-biet-giua-cac-loai-tieu',
        excerpt: 'Cùng nguồn gốc từ cây hồ tiêu, nhưng mỗi loại lại có hương vị và công dụng khác nhau. Bài viết này giải thích chi tiết từng loại.',
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&h=400&fit=crop',
        category: 'Kiến thức cà phê',
        date: '2026-02-18',
        readTime: '4 phút đọc',
    },
];

export default function BlogPage() {
    const [activeCategory, setActiveCategory] = useState('Tất cả');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredPosts = ALL_POSTS.filter(post => {
        const matchCat = activeCategory === 'Tất cả' || post.category === activeCategory;
        const matchSearch = searchQuery === '' ||
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch;
    });

    const featuredPost = ALL_POSTS[0];
    const regularPosts = filteredPosts.filter(p => p.id !== featuredPost.id || activeCategory !== 'Tất cả' || searchQuery);

    return (
        <main className="blog-page">
            {/* Hero */}
            <section className="blog-hero">
                <div className="container">
                    <span className="section-label">Blog & Kiến thức</span>
                    <h1 className="blog-hero-title">Góc Chia Sẻ</h1>
                    <p className="blog-hero-subtitle">
                        Khám phá thế giới cà phê, ẩm thực nông sản Việt Nam và bí quyết thưởng thức đúng cách.
                    </p>
                </div>
            </section>

            <div className="container blog-container">
                {/* Toolbar */}
                <div className="blog-toolbar">
                    {/* Category filters */}
                    <div className="blog-categories">
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat}
                                className={`blog-cat-btn ${activeCategory === cat ? 'active' : ''}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Search */}
                    <div className="blog-search">
                        <Search size={16} className="blog-search-icon" />
                        <input
                            type="text"
                            placeholder="Tìm bài viết..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="blog-search-input"
                            id="blog-search-input"
                        />
                    </div>
                </div>

                {/* Featured post - shown only when no filter */}
                {activeCategory === 'Tất cả' && !searchQuery && (
                    <Link to={`/blog/${featuredPost.slug}`} className="blog-featured">
                        <div className="blog-featured-img">
                            <img src={featuredPost.image} alt={featuredPost.title} />
                        </div>
                        <div className="blog-featured-info">
                            <div className="blog-featured-meta">
                                <span className="blog-cat-tag">{featuredPost.category}</span>
                                <span className="blog-date">{fmtDate(featuredPost.date)}</span>
                            </div>
                            <h2 className="blog-featured-title">{featuredPost.title}</h2>
                            <p className="blog-featured-excerpt">{featuredPost.excerpt}</p>
                            <div className="blog-featured-footer">
                                <span className="blog-readtime">
                                    <Clock size={14} />
                                    {featuredPost.readTime}
                                </span>
                                <span className="blog-read-more">
                                    Đọc tiếp <ChevronRight size={14} />
                                </span>
                            </div>
                        </div>
                    </Link>
                )}

                {/* Post grid */}
                {filteredPosts.length === 0 ? (
                    <div className="blog-empty">
                        <div className="blog-empty-icon">📝</div>
                        <h3>Không tìm thấy bài viết</h3>
                        <p>Thử thay đổi từ khóa hoặc danh mục.</p>
                        <button
                            className="btn btn-primary"
                            onClick={() => { setActiveCategory('Tất cả'); setSearchQuery(''); }}
                        >
                            Xem tất cả
                        </button>
                    </div>
                ) : (
                    <div className="blog-posts-grid">
                        {(activeCategory === 'Tất cả' && !searchQuery ? regularPosts : filteredPosts).map(post => (
                            <article key={post.id} className="blog-post-card">
                                <Link to={`/blog/${post.slug}`} className="blog-post-img-link">
                                    <img src={post.image} alt={post.title} />
                                    <span className="blog-cat-overlay">{post.category}</span>
                                </Link>
                                <div className="blog-post-body">
                                    <div className="blog-post-meta">
                                        <span className="blog-date">{fmtDate(post.date)}</span>
                                        <span className="blog-readtime">
                                            <Clock size={12} />
                                            {post.readTime}
                                        </span>
                                    </div>
                                    <h3 className="blog-post-title">
                                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                                    </h3>
                                    <p className="blog-post-excerpt">{post.excerpt}</p>
                                    <Link to={`/blog/${post.slug}`} className="blog-read-link">
                                        Đọc tiếp <ChevronRight size={14} />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {/* Newsletter */}
                <div className="blog-newsletter">
                    <span className="blog-newsletter-icon">📧</span>
                    <div className="blog-newsletter-content">
                        <h3>Nhận bài viết mới nhất</h3>
                        <p>Đăng ký để nhận thông báo về bài viết mới, ưu đãi và bí quyết pha cà phê ngon.</p>
                    </div>
                    <form
                        className="blog-newsletter-form"
                        onSubmit={e => {
                            e.preventDefault();
                            import('react-hot-toast').then(({ default: toast }) => {
                                toast.success('Đăng ký thành công! ☕');
                            });
                            e.target.reset();
                        }}
                    >
                        <input
                            type="email"
                            placeholder="Email của bạn..."
                            required
                            id="blog-newsletter-email"
                        />
                        <button type="submit" className="btn btn-primary" id="blog-newsletter-submit">Đăng ký</button>
                    </form>
                </div>
            </div>
        </main>
    );
}
