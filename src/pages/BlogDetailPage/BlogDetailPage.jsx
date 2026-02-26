import { useParams, Link } from 'react-router-dom';
import { Clock, ArrowLeft, Share2, Tag } from 'lucide-react';
import { formatDate } from '../../utils/helpers';
import './BlogDetailPage.css';

// Extend with all posts + full content
const ALL_POSTS = [
    {
        id: 1,
        title: 'Arabica vs Robusta: Sự khác biệt mà bạn cần biết',
        slug: 'arabica-vs-robusta',
        excerpt: 'Hai loại cà phê phổ biến nhất thế giới có gì khác nhau? Hương vị, caffeine, cách pha – tất cả đều có sự khác biệt thú vị mà bạn nên khám phá.',
        image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=1200&h=600&fit=crop',
        category: 'Kiến thức cà phê',
        date: '2026-01-15',
        readTime: '5 phút đọc',
        content: `
            <h2>Arabica và Robusta – Hai thế giới cà phê</h2>
            <p>Khi bạn mua cà phê, hai cái tên <strong>Arabica</strong> và <strong>Robusta</strong> luôn xuất hiện. Nhưng chính xác thì chúng khác nhau ở điểm nào? Hãy cùng tìm hiểu.</p>
            
            <h3>1. Arabica – Nữ hoàng của cà phê</h3>
            <p>Arabica (Coffea arabica) chiếm khoảng 60% sản lượng cà phê thế giới. Loại cà phê này có hương vị phức tạp hơn với nốt hoa quả, berries, sô-cô-la và caramel. Hàm lượng caffeine thấp hơn (khoảng 1.2-1.5%), tạo cảm giác nhẹ nhàng hơn.</p>
            <ul>
                <li>Trồng ở độ cao: 600 - 2000m</li>
                <li>Hương vị: Hoa quả, thanh dịu, phức hợp</li>
                <li>Caffeine: ~1.2-1.5%</li>
                <li>Giá thành: Cao hơn Robusta</li>
            </ul>
            
            <h3>2. Robusta – Sức mạnh và độ đậm</h3>
            <p>Robusta (Coffea canephora) nổi bật với vị đắng mạnh, body nặng và tạo crema dày đặc – rất phù hợp cho espresso và cà phê sữa. Hàm lượng caffeine cao hơn gần gấp đôi (2.7%), mang lại năng lượng tốt hơn.</p>
            <ul>
                <li>Trồng ở độ cao: 0 - 900m</li>
                <li>Hương vị: Đắng mạnh, earthy, gỗ</li>
                <li>Caffeine: ~2.7%</li>
                <li>Giá thành: Thấp hơn Arabica</li>
            </ul>
            
            <h3>3. Nên chọn loại nào?</h3>
            <p>Không có loại nào "tốt hơn" – tất cả phụ thuộc vào sở thích của bạn:</p>
            <ul>
                <li>Thích cà phê nhẹ, thơm, dùng pour over hoặc drip → Chọn Arabica</li>
                <li>Thích cà phê đậm, đắng, pha espresso hoặc cà phê sữa → Chọn Robusta</li>
                <li>Muốn cân bằng → Blend 70/30 là lựa chọn tuyệt vời</li>
            </ul>
            
            <p>Tại Nông Sản Phú Yên, chúng tôi cung cấp cả hai loại cùng các blend được thiết kế riêng để bạn tìm được hương vị ưa thích nhất.</p>
        `,
        author: { name: 'Trần Thị Hương', role: 'Q-Grader', avatar: 'https://i.pravatar.cc/60?img=47' },
        tags: ['Arabica', 'Robusta', 'Cà phê', 'Kiến thức'],
    },
    {
        id: 2,
        title: 'Mứt gừng Phú Yên – Đặc sản xứ Nẫu trăm năm',
        slug: 'mut-gung-phu-yen-dac-san',
        excerpt: 'Gừng Sơn Hòa Phú Yên nổi tiếng cay nồng nhất Việt Nam. Cùng khám phá hành trình từ củ gừng tươi đến mứt gừng thơm ngon đặc sản vùng đất này.',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1200&h=600&fit=crop',
        category: 'Sản phẩm',
        date: '2026-01-22',
        readTime: '4 phút đọc',
        content: `
            <h2>Mứt gừng Phú Yên – Hơn 100 năm hương vị</h2>
            <p>Nhắc đến <strong>Phú Yên</strong>, người ta thường nghĩ đến nắng vàng, ghềnh đá và biển xanh. Nhưng ẩm thực Phú Yên cũng có những đặc sản không thể không nhắc: mứt gừng.</p>
            
            <h3>Gừng Sơn Hòa – Nguyên liệu đặc biệt</h3>
            <p>Gừng trồng tại vùng Sơn Hòa, Phú Yên được trồng trên đất đỏ bazan màu mỡ, khí hậu khô ráo quanh năm. Chính điều kiện đó tạo nên củ gừng cay nồng đặc trưng, thơm hơn và nhiều tinh dầu hơn gừng các vùng khác.</p>
            
            <h3>Quy trình làm mứt thủ công</h3>
            <ol>
                <li><strong>Chọn gừng:</strong> Chỉ dùng gừng tươi không nhăn, không mốc, đường kính từ 2cm trở lên</li>
                <li><strong>Rửa sạch và thái lát:</strong> Lát dày khoảng 3-5mm, đều tay</li>
                <li><strong>Luộc sơ:</strong> Luộc với nước muối nhạt 2-3 lần để giảm bớt độ cay gắt</li>
                <li><strong>Sên đường:</strong> Sên bằng đường mía vàng với lửa nhỏ trong 2-3 giờ</li>
                <li><strong>Phơi/sấy:</strong> Phơi khô tự nhiên hoặc sấy ở nhiệt độ thấp</li>
                <li><strong>Đóng gói:</strong> Đóng vào hũ thủy tinh sạch, có van silicon chống ẩm</li>
            </ol>
            
            <h3>Cách dùng mứt gừng</h3>
            <p>Mứt gừng Phú Yên không chỉ dùng như kẹo ngày Tết. Bạn có thể:</p>
            <ul>
                <li>Pha trà gừng: 2-3 lát mứt + nước sôi 80°C</li>
                <li>Làm topping cho bánh, kem, yogurt</li>
                <li>Dùng làm gia vị trong nấu ăn (tương tự gừng tươi)</li>
                <li>Ăn trực tiếp sau bữa ăn để hỗ trợ tiêu hóa</li>
            </ul>
        `,
        author: { name: 'Nguyễn Văn Thành', role: 'Sáng lập', avatar: 'https://i.pravatar.cc/60?img=12' },
        tags: ['Mứt gừng', 'Phú Yên', 'Đặc sản', 'Thủ công'],
    },
    {
        id: 3,
        title: 'Hướng dẫn pha cà phê Phin chuẩn vị Việt Nam',
        slug: 'huong-dan-pha-ca-phe-phin',
        excerpt: 'Pha cà phê phin tưởng đơn giản nhưng có nhiều bí quyết để có ly cà phê hoàn hảo. Nước nóng bao nhiêu độ? Bao nhiêu gram cà phê? Tất cả trong bài viết này.',
        image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200&h=600&fit=crop',
        category: 'Hướng dẫn',
        date: '2026-02-01',
        readTime: '6 phút đọc',
        content: `
            <h2>Bí quyết pha cà phê Phin chuẩn vị</h2>
            <p>Phin cà phê – biểu tượng ẩm thực Việt Nam. Một ly cà phê phin ngon không chỉ cần cà phê tốt mà còn cần kỹ thuật đúng. Hãy cùng học từng bước!</p>
            
            <h3>Dụng cụ cần chuẩn bị</h3>
            <ul>
                <li>Phin inox 8-12 lỗ (loại 3 phần với đáy lưới, vành, nắp)</li>
                <li>Cà phê rang xay vừa-đậm: 15-20g</li>
                <li>Nước nóng: 90-95°C (không nên dùng nước sôi 100°C)</li>
                <li>Ly hoặc tách chịu nhiệt</li>
                <li>Đường/sữa đặc (nếu dùng)</li>
            </ul>
            
            <h3>Các bước pha</h3>
            <ol>
                <li><strong>Tráng phin:</strong> Đổ ít nước sôi vào phin để tráng ấm và loại bỏ mùi kim loại</li>
                <li><strong>Cho cà phê:</strong> Cho 15-20g cà phê vào phin, lắc nhẹ để bằng mặt</li>
                <li><strong>Đặt lưới nén:</strong> Đặt vành nén nhẹ lên mặt cà phê (không cần vặn chặt)</li>
                <li><strong>Chế nước nóng lần 1:</strong> Đổ khoảng 20-30ml nước 90°C, đợi 30 giây cho cà phê nở ra (gọi là &quot;bloom&quot;)</li>
                <li><strong>Chế nước lần 2:</strong> Đổ thêm nước đến đầy phin (khoảng 100-120ml)</li>
                <li><strong>Đợi nhỏ giọt:</strong> Đậy nắp và đợi khoảng 4-6 phút cho cà phê nhỏ xuống</li>
                <li><strong>Thưởng thức:</strong> Khuấy đều nếu có sữa đặc, hoặc thêm đá nếu uống lạnh</li>
            </ol>
            
            <h3>Mẹo để ly cà phê hoàn hảo</h3>
            <ul>
                <li>Tỷ lệ cà phê:nước lý tưởng là 1:7 đến 1:10</li>
                <li>Cà phê xay vừa (không quá mịn, không quá thô)</li>
                <li>Nước 90-93°C là lý tưởng – dùng nhiệt kế để chính xác</li>
                <li>Không vặn lưới quá chặt – sẽ làm nước chảy quá chậm</li>
                <li>Uống ngay khi vừa nhỏ xong để giữ hương thơm tốt nhất</li>
            </ul>
        `,
        author: { name: 'Trần Thị Hương', role: 'Q-Grader', avatar: 'https://i.pravatar.cc/60?img=47' },
        tags: ['Phin cà phê', 'Hướng dẫn', 'Cách pha', 'Kỹ thuật'],
    },
];

export default function BlogDetailPage() {
    const { slug } = useParams();
    const post = ALL_POSTS.find(p => p.slug === slug);

    if (!post) {
        return (
            <main style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1.5rem', padding: '2rem', textAlign: 'center' }}>
                <div style={{ fontSize: '4rem' }}>📝</div>
                <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', color: '#2C1810' }}>
                    Bài viết không tồn tại
                </h1>
                <Link to="/blog" className="btn btn-primary">Quay lại Blog</Link>
            </main>
        );
    }

    const relatedPosts = ALL_POSTS.filter(p => p.id !== post.id).slice(0, 2);

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({ title: post.title, url: window.location.href });
        } else {
            navigator.clipboard.writeText(window.location.href);
            import('react-hot-toast').then(({ default: toast }) => {
                toast.success('Đã sao chép link! ✓');
            });
        }
    };

    return (
        <main className="blog-detail-page">
            {/* Hero */}
            <div className="blog-detail-hero">
                <img src={post.image} alt={post.title} className="blog-detail-hero-img" />
                <div className="blog-detail-hero-overlay" />
                <div className="container blog-detail-hero-content">
                    <Link to="/blog" className="blog-back-link">
                        <ArrowLeft size={16} />
                        Quay lại Blog
                    </Link>
                    <span className="blog-cat-tag">{post.category}</span>
                    <h1 className="blog-detail-title">{post.title}</h1>
                    <div className="blog-detail-meta">
                        <img src={post.author.avatar} alt={post.author.name} className="blog-author-avatar" />
                        <div>
                            <strong>{post.author.name}</strong>
                            <span>{post.author.role}</span>
                        </div>
                        <span className="blog-meta-sep">•</span>
                        <span>{formatDate(post.date)}</span>
                        <span className="blog-meta-sep">•</span>
                        <Clock size={14} />
                        <span>{post.readTime}</span>
                    </div>
                </div>
            </div>

            <div className="container blog-detail-container">
                <div className="blog-detail-layout">
                    {/* Main content */}
                    <article className="blog-detail-article">
                        <p className="blog-detail-excerpt">{post.excerpt}</p>
                        <div
                            className="blog-detail-content"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />

                        {/* Tags */}
                        <div className="blog-tags">
                            <Tag size={15} />
                            {post.tags.map(tag => (
                                <span key={tag} className="blog-tag">{tag}</span>
                            ))}
                        </div>

                        {/* Share */}
                        <div className="blog-share">
                            <span>Chia sẻ bài viết:</span>
                            <button className="btn btn-outline btn-sm" onClick={handleShare} id="share-blog-btn">
                                <Share2 size={14} />
                                Chia sẻ
                            </button>
                        </div>
                    </article>

                    {/* Sidebar */}
                    <aside className="blog-sidebar">
                        {/* Author box */}
                        <div className="blog-author-box">
                            <img src={post.author.avatar} alt={post.author.name} className="blog-author-box-img" />
                            <h3>{post.author.name}</h3>
                            <span>{post.author.role}</span>
                            <p>Thành viên đội ngũ Nông Sản Phú Yên. Chuyên gia trong lĩnh vực cà phê và nông sản Việt Nam.</p>
                        </div>

                        {/* Related */}
                        <div className="blog-sidebar-related">
                            <h3 className="blog-sidebar-title">Bài viết liên quan</h3>
                            {relatedPosts.map(p => (
                                <Link key={p.id} to={`/blog/${p.slug}`} className="blog-related-item">
                                    <img src={p.image} alt={p.title} />
                                    <div>
                                        <span className="blog-related-cat">{p.category}</span>
                                        <p>{p.title}</p>
                                        <small>{formatDate(p.date)}</small>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* CTA */}
                        <div className="blog-sidebar-cta">
                            <span className="blog-sidebar-cta-icon">☕</span>
                            <h3>Muốn thử ngay?</h3>
                            <p>Khám phá các sản phẩm cà phê rang xay nguyên chất của chúng tôi.</p>
                            <Link to="/san-pham?category=cafe-rang-xay" className="btn btn-primary" id="blog-shop-btn">
                                Mua ngay
                            </Link>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}
