import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { FEATURED_PRODUCTS, TESTIMONIALS, STATS, BLOG_POSTS, PRODUCT_CATEGORIES } from '../../data/products';
import ProductCard from '../../components/ProductCard/ProductCard';
import { formatDate } from '../../utils/helpers';
import './HomePage.css';

const CategoryCard = ({ cat }) => {
    const imagePaths = {
        'cafe-rang-xay': 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=300&fit=crop',
        'mut-gung': 'https://images.unsplash.com/photo-1617634754236-2942d1bcf2e0?w=400&h=300&fit=crop',
        'ho-tieu': 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        'ca-phe-nhan': 'https://images.unsplash.com/photo-1610632380989-7f4c06a38b0e?w=400&h=300&fit=crop',
    };

    if (cat.id === 'all') return null;

    return (
        <Link to={`/san-pham?category=${cat.id}`} className="category-card" id={`cat-${cat.id}`}>
            <div className="category-card-img">
                <img src={imagePaths[cat.id]} alt={cat.name} loading="lazy" />
                <div className="category-card-overlay" />
            </div>
            <div className="category-card-body">
                <span className="category-card-icon">{cat.icon}</span>
                <h3 className="category-card-name">{cat.name}</h3>
                <span className="category-card-link">
                    Khám phá <ArrowRight size={14} />
                </span>
            </div>
        </Link>
    );
};

const StatCard = ({ stat }) => (
    <div className="stat-card">
        <div className="stat-icon">{stat.icon}</div>
        <div className="stat-value">{stat.value}</div>
        <div className="stat-label">{stat.label}</div>
    </div>
);

const TestimonialCard = ({ t }) => (
    <div className="testimonial-card">
        <div className="testimonial-quote">"</div>
        <p className="testimonial-text">{t.text}</p>
        <div className="testimonial-footer">
            <img src={t.avatar} alt={t.name} className="testimonial-avatar" loading="lazy" />
            <div className="testimonial-author">
                <strong className="testimonial-name">{t.name}</strong>
                <span className="testimonial-role">{t.role} • {t.city}</span>
            </div>
            <div className="testimonial-stars">
                {'★'.repeat(t.rating)}
            </div>
        </div>
    </div>
);

const BlogCard = ({ post }) => (
    <article className="blog-card">
        <Link to={`/blog/${post.slug}`} className="blog-card-img-link">
            <img src={post.image} alt={post.title} className="blog-card-img" loading="lazy" />
        </Link>
        <div className="blog-card-body">
            <span className="blog-card-cat">{post.category}</span>
            <h3 className="blog-card-title">
                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
            </h3>
            <p className="blog-card-excerpt">{post.excerpt}</p>
            <div className="blog-card-footer">
                <span className="blog-card-date">{formatDate(post.date)}</span>
                <span className="blog-card-read">{post.readTime}</span>
            </div>
        </div>
    </article>
);

export default function HomePage() {
    return (
        <main>
            {/* ====== HERO ====== */}
            <section className="hero" aria-label="Banner chào mừng">
                <div className="hero-bg" />
                <div className="hero-particles">
                    {Array.from({ length: 12 }).map((_, i) => (
                        <div key={i} className="hero-particle" style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${5 + Math.random() * 5}s`,
                        }} />
                    ))}
                </div>
                <div className="container hero-container">
                    <div className="hero-content">
                        <span className="hero-label">🌿 Nông Sản Phú Yên</span>
                        <h1 className="hero-title">
                            Hương Vị <br />
                            <span className="hero-title-highlight">Đích Thực</span><br />
                            Từ Đất Việt
                        </h1>
                        <p className="hero-subtitle">
                            Cà phê rang xay nguyên chất, mứt gừng Phú Yên và hồ tiêu Phú Quốc —
                            được tuyển chọn kỹ lưỡng, chế biến tự nhiên, mang đến trải nghiệm
                            ẩm thực thuần Việt đến từng gia đình.
                        </p>
                        <div className="hero-actions">
                            <Link to="/san-pham" className="btn btn-primary btn-lg" id="hero-shop-btn">
                                Khám phá sản phẩm
                                <ChevronRight size={18} />
                            </Link>
                            <Link to="/ve-chung-toi" className="btn btn-outline hero-btn-outline" id="hero-about-btn">
                                Về Chúng Tôi
                            </Link>
                        </div>
                        <div className="hero-trust">
                            <div className="trust-item">✓ 100% Nguyên chất</div>
                            <div className="trust-dot" />
                            <div className="trust-item">✓ Không phụ gia</div>
                            <div className="trust-dot" />
                            <div className="trust-item">✓ Giao toàn quốc</div>
                        </div>
                    </div>
                    <div className="hero-visual">
                        <div className="hero-img-wrapper">
                            <img
                                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=700&fit=crop"
                                alt="Cà phê rang xay nguyên chất Nông Sản Phú Yên"
                                className="hero-img"
                            />
                            <div className="hero-img-badge">
                                <div className="hero-badge-inner">
                                    <span className="hero-badge-icon">☕</span>
                                    <span className="hero-badge-text">Vừa rang<br />hôm nay</span>
                                </div>
                            </div>
                            <div className="hero-img-badge hero-img-badge-2">
                                <div className="hero-badge-inner">
                                    <span className="hero-badge-icon">🌿</span>
                                    <span className="hero-badge-text">100%<br />Tự nhiên</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="hero-scroll-indicator" aria-hidden="true">
                    <div className="scroll-dot" />
                </div>
            </section>

            {/* ====== STATS ====== */}
            <section className="stats-section section-sm">
                <div className="container">
                    <div className="stats-grid">
                        {STATS.map((stat, i) => (
                            <StatCard key={i} stat={stat} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ====== CATEGORIES ====== */}
            <section className="section" aria-labelledby="categories-heading">
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">Danh mục sản phẩm</span>
                        <h2 className="section-title" id="categories-heading">
                            Chúng Tôi Bán Gì?
                        </h2>
                        <p className="section-subtitle">
                            Từ cà phê rang xay đặc biệt đến mứt gừng Phú Yên truyền thống và hồ tiêu nguyên chất —
                            tất cả đều đến trực tiếp từ vùng nguyên liệu.
                        </p>
                    </div>
                    <div className="categories-grid">
                        {PRODUCT_CATEGORIES.filter(c => c.id !== 'all').map((cat) => (
                            <CategoryCard key={cat.id} cat={cat} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ====== FEATURED PRODUCTS ====== */}
            <section className="section featured-section" aria-labelledby="featured-heading">
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">Nổi bật</span>
                        <h2 className="section-title" id="featured-heading">
                            Sản Phẩm Được Yêu Thích
                        </h2>
                        <p className="section-subtitle">
                            Những sản phẩm bán chạy nhất, được hàng nghìn khách hàng tin dùng và đánh giá cao.
                        </p>
                    </div>
                    <div className="products-grid">
                        {FEATURED_PRODUCTS.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                    <div className="section-footer">
                        <Link to="/san-pham" className="btn btn-dark btn-lg" id="view-all-btn">
                            Xem tất cả sản phẩm
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ====== ABOUT BANNER ====== */}
            <section className="about-banner section" aria-labelledby="about-heading">
                <div className="container">
                    <div className="about-banner-inner">
                        <div className="about-banner-content">
                            <span className="section-label">Câu chuyện của chúng tôi</span>
                            <h2 className="section-title" id="about-heading" style={{ textAlign: 'left', marginBottom: '1rem' }}>
                                Hành Trình Từ Vườn<br />
                                Đến Tách Cà Phê
                            </h2>
                            <p className="about-text">
                                Được thành lập tại Phú Yên — vùng đất nổi tiếng với nắng vàng và biển xanh —
                                chúng tôi mang sứ mệnh đưa những tinh hoa nông sản Việt Nam đến tay người tiêu dùng
                                với chất lượng tốt nhất và giá thành hợp lý nhất.
                            </p>
                            <p className="about-text">
                                Từ những vườn cà phê Arabica Cầu Đất trên độ cao 1.500m, đến rừng gừng Sơn Hòa
                                thơm nồng và vườn tiêu Phú Quốc nổi tiếng — chúng tôi trực tiếp thu mua,
                                kiểm soát chất lượng và chế biến theo tiêu chuẩn sạch.
                            </p>
                            <div className="about-badges">
                                <div className="about-badge">
                                    <span className="about-badge-icon">🌿</span>
                                    <div>
                                        <strong>Hữu cơ tự nhiên</strong>
                                        <small>Không phẩm màu, không phụ gia</small>
                                    </div>
                                </div>
                                <div className="about-badge">
                                    <span className="about-badge-icon">🏅</span>
                                    <div>
                                        <strong>Chứng nhận chất lượng</strong>
                                        <small>4C, ISO, VSATP</small>
                                    </div>
                                </div>
                            </div>
                            <Link to="/ve-chung-toi" className="btn btn-primary btn-lg" id="about-link-btn">
                                Tìm hiểu thêm
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                        <div className="about-banner-img">
                            <div className="about-img-main">
                                <img
                                    src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500&h=600&fit=crop"
                                    alt="Vườn cà phê Nông Sản Phú Yên"
                                />
                            </div>
                            <div className="about-img-secondary">
                                <img
                                    src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=300&h=300&fit=crop"
                                    alt="Cà phê rang xay"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ====== TESTIMONIALS ====== */}
            <section className="section testimonials-section" aria-labelledby="reviews-heading">
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">Khách hàng nói gì</span>
                        <h2 className="section-title" id="reviews-heading">
                            Đánh Giá Từ Khách Hàng
                        </h2>
                    </div>
                    <div className="testimonials-grid">
                        {TESTIMONIALS.map((t) => (
                            <TestimonialCard key={t.id} t={t} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ====== BLOG ====== */}
            <section className="section blog-section" aria-labelledby="blog-heading">
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">Kiến thức & Tin tức</span>
                        <h2 className="section-title" id="blog-heading">
                            Góc Chia Sẻ
                        </h2>
                        <p className="section-subtitle">
                            Khám phá thế giới cà phê, ẩm thực nông sản và những bí quyết thưởng thức đúng cách.
                        </p>
                    </div>
                    <div className="blog-grid">
                        {BLOG_POSTS.map((post) => (
                            <BlogCard key={post.id} post={post} />
                        ))}
                    </div>
                    <div className="section-footer">
                        <Link to="/blog" className="btn btn-outline btn-lg" id="view-blog-btn">
                            Xem tất cả bài viết
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ====== NEWSLETTER ====== */}
            <section className="newsletter-section section-sm" aria-labelledby="newsletter-heading">
                <div className="container">
                    <div className="newsletter-inner">
                        <div className="newsletter-content">
                            <span className="newsletter-icon">📧</span>
                            <h2 className="newsletter-title" id="newsletter-heading">
                                Nhận Ưu Đãi Độc Quyền
                            </h2>
                            <p className="newsletter-subtitle">
                                Đăng ký nhận thông tin sản phẩm mới, ưu đãi và bí quyết pha cà phê ngon.
                            </p>
                        </div>
                        <form className="newsletter-form" onSubmit={(e) => {
                            e.preventDefault();
                            const input = e.target.elements.email;
                            if (input.value) {
                                import('react-hot-toast').then(({ default: toast }) => {
                                    toast.success('Đăng ký thành công! Cảm ơn bạn ☕');
                                });
                                input.value = '';
                            }
                        }}>
                            <input
                                type="email"
                                name="email"
                                placeholder="Nhập địa chỉ email của bạn..."
                                className="newsletter-input"
                                required
                                id="newsletter-email"
                                aria-label="Địa chỉ email"
                            />
                            <button type="submit" className="btn btn-primary" id="newsletter-submit">
                                Đăng ký ngay
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
}
