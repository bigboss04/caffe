import { Link } from 'react-router-dom';
import { ArrowRight, Award, Heart, Leaf, Users, Clock, MapPin } from 'lucide-react';
import './AboutPage.css';

const TEAM = [
    {
        name: 'Nguyễn Văn Thành',
        role: 'Sáng lập & Giám đốc',
        bio: '15 năm kinh nghiệm trong ngành cà phê. Xuất thân từ gia đình trồng cà phê 3 đời tại Đà Lạt.',
        avatar: 'https://i.pravatar.cc/200?img=12',
        icon: '☕',
    },
    {
        name: 'Trần Thị Hương',
        role: 'Chuyên gia Rang xay',
        bio: 'Q-Grader được chứng nhận bởi CQI. Từng làm việc tại các nhà rang cà phê ở Hàn Quốc và Nhật Bản.',
        avatar: 'https://i.pravatar.cc/200?img=47',
        icon: '🔬',
    },
    {
        name: 'Lê Minh Quân',
        role: 'Quản lý Vùng nguyên liệu',
        bio: 'Trực tiếp quản lý mối quan hệ với 30+ nông hộ tại Phú Yên, Đắk Nông, Phú Quốc.',
        avatar: 'https://i.pravatar.cc/200?img=68',
        icon: '🌿',
    },
    {
        name: 'Phạm Thị Lan',
        role: 'Kiểm soát chất lượng',
        bio: 'Kỹ sư thực phẩm, chịu trách nhiệm đảm bảo mọi lô hàng đạt chuẩn ISO 22000 và VSATP.',
        avatar: 'https://i.pravatar.cc/200?img=32',
        icon: '✅',
    },
];

const MILESTONES = [
    { year: '2009', title: 'Thành lập', desc: 'Ra đời từ vườn cà phê gia đình tại TP. Tuy Hòa, Phú Yên với đam mê cà phê thuần Việt.' },
    { year: '2013', title: 'Mở rộng sản phẩm', desc: 'Bổ sung mứt gừng Phú Yên và hồ tiêu Phú Quốc vào danh mục sản phẩm.' },
    { year: '2017', title: 'Chứng nhận 4C & ISO', desc: 'Đạt chứng nhận 4C (Common Code for the Coffee Community) và ISO 22000 cho hệ thống quản lý an toàn thực phẩm.' },
    { year: '2020', title: 'Bán hàng online', desc: 'Ra mắt website thương mại điện tử, phục vụ khách hàng toàn quốc.' },
    { year: '2023', title: 'Xuất khẩu đầu tiên', desc: 'Xuất khẩu cà phê nhân xanh sang thị trường Hàn Quốc và Nhật Bản.' },
    { year: '2026', title: 'Hôm nay', desc: 'Hơn 500 khách hàng tin tưởng, 30+ nông hộ đối tác, phục vụ toàn quốc.' },
];

const VALUES = [
    {
        icon: <Leaf size={28} />,
        title: 'Tự nhiên & Sạch',
        desc: '100% nguyên chất, không phẩm màu, không chất bảo quản. Chúng tôi nói không với bất kỳ phụ gia nào ảnh hưởng đến sức khỏe.',
    },
    {
        icon: <Award size={28} />,
        title: 'Chất lượng Cao cấp',
        desc: 'Mỗi sản phẩm đều qua kiểm định nghiêm ngặt trước khi đến tay khách hàng. Cam kết đổi trả dễ dàng trong 7 ngày.',
    },
    {
        icon: <Heart size={28} />,
        title: 'Hỗ trợ Nông dân',
        desc: 'Chúng tôi trực tiếp thu mua từ nông hộ, đảm bảo giá công bằng và giúp nâng cao thu nhập cho người nông dân Việt Nam.',
    },
    {
        icon: <Users size={28} />,
        title: 'Cộng đồng Khách hàng',
        desc: 'Xây dựng cộng đồng những người yêu thích cà phê và nông sản Việt. Lắng nghe và cải thiện không ngừng.',
    },
];

export default function AboutPage() {
    return (
        <main className="about-page">
            {/* Hero */}
            <section className="about-hero">
                <div className="about-hero-bg" />
                <div className="container">
                    <div className="about-hero-content">
                        <span className="section-label">Về chúng tôi</span>
                        <h1 className="about-hero-title">
                            Hành Trình Từ Vườn<br />
                            <span className="highlight-golden">Đến Tách Cà Phê</span>
                        </h1>
                        <p className="about-hero-subtitle">
                            Được thành lập tại Phú Yên năm 2009 với niềm đam mê thuần Việt —
                            chúng tôi mang sứ mệnh đưa tinh hoa nông sản Việt Nam đến từng gia đình,
                            với chất lượng tốt nhất và giá thành minh bạch nhất.
                        </p>
                    </div>
                </div>
                <div className="about-hero-stats">
                    <div className="container">
                        <div className="about-stat-row">
                            {[
                                { icon: <Clock size={20} />, value: '15+', label: 'Năm kinh nghiệm' },
                                { icon: <Users size={20} />, value: '500+', label: 'Khách hàng tin tưởng' },
                                { icon: <MapPin size={20} />, value: '30+', label: 'Nông hộ đối tác' },
                                { icon: <Award size={20} />, value: '5', label: 'Chứng nhận quốc tế' },
                            ].map((s, i) => (
                                <div key={i} className="about-stat-item">
                                    <div className="about-stat-icon">{s.icon}</div>
                                    <div className="about-stat-value">{s.value}</div>
                                    <div className="about-stat-label">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Story */}
            <section className="section story-section">
                <div className="container">
                    <div className="story-grid">
                        <div className="story-images">
                            <div className="story-img-main">
                                <img
                                    src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&h=700&fit=crop"
                                    alt="Vườn cà phê Nông Sản Phú Yên"
                                />
                            </div>
                            <div className="story-img-secondary">
                                <img
                                    src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=300&fit=crop"
                                    alt="Cà phê rang xay"
                                />
                                <div className="story-img-badge">
                                    <span>🏆</span>
                                    <div>
                                        <strong>Chất lượng</strong>
                                        <small>Được công nhận</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="story-content">
                            <span className="section-label">Câu chuyện của chúng tôi</span>
                            <h2 className="section-title" style={{ textAlign: 'left' }}>
                                Từ Niềm Đam Mê<br />Đến Thương Hiệu
                            </h2>
                            <p className="story-text">
                                Tất cả bắt đầu từ năm 2009, khi anh Nguyễn Văn Thành — con trai của một gia đình
                                trồng cà phê lâu đời tại Đà Lạt — quyết định mang những hạt cà phê rang mộc,
                                thuần chất đến tay người tiêu dùng Việt Nam.
                            </p>
                            <p className="story-text">
                                Không dùng chất tẩy, không pha tạp, không phụ gia — đó là nguyên tắc bất di bất dịch
                                từ ngày đầu. Dần dần, sản phẩm lan rộng từ vài khách hàng thân quen đến hàng trăm
                                gia đình và quán cà phê trên cả nước.
                            </p>
                            <p className="story-text">
                                Năm 2013, chúng tôi mở rộng sang mứt gừng Phú Yên — đặc sản từ vùng đất quê hương —
                                và hồ tiêu Phú Quốc nổi tiếng thế giới, tạo nên bộ ba sản phẩm đặc sắc mang thương hiệu
                                <strong> Nông Sản Phú Yên</strong>.
                            </p>
                            <div className="story-certifications">
                                {['4C Certified', 'ISO 22000', 'VSATP', 'FDA Compliant', 'Organic'].map(cert => (
                                    <span key={cert} className="cert-tag">✅ {cert}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section values-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">Giá trị cốt lõi</span>
                        <h2 className="section-title">Chúng Tôi Tin Vào</h2>
                        <p className="section-subtitle">
                            Bốn giá trị cốt lõi định hướng mọi quyết định kinh doanh và sản phẩm của chúng tôi.
                        </p>
                    </div>
                    <div className="values-grid">
                        {VALUES.map((v, i) => (
                            <div key={i} className="value-card">
                                <div className="value-icon">{v.icon}</div>
                                <h3 className="value-title">{v.title}</h3>
                                <p className="value-desc">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="section timeline-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">Hành trình phát triển</span>
                        <h2 className="section-title">Những Dấu Mốc Quan Trọng</h2>
                    </div>
                    <div className="timeline">
                        {MILESTONES.map((m, i) => (
                            <div key={i} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
                                <div className="timeline-content">
                                    <span className="timeline-year">{m.year}</span>
                                    <h3 className="timeline-title">{m.title}</h3>
                                    <p className="timeline-desc">{m.desc}</p>
                                </div>
                                <div className="timeline-dot" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section team-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">Đội ngũ của chúng tôi</span>
                        <h2 className="section-title">Những Con Người Đằng Sau</h2>
                        <p className="section-subtitle">
                            Đội ngũ chuyên gia giàu kinh nghiệm, tâm huyết với nông sản Việt Nam.
                        </p>
                    </div>
                    <div className="team-grid">
                        {TEAM.map((member, i) => (
                            <div key={i} className="team-card">
                                <div className="team-avatar-wrap">
                                    <img src={member.avatar} alt={member.name} className="team-avatar" />
                                    <span className="team-icon">{member.icon}</span>
                                </div>
                                <h3 className="team-name">{member.name}</h3>
                                <span className="team-role">{member.role}</span>
                                <p className="team-bio">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Farm images */}
            <section className="section farm-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">Vùng nguyên liệu</span>
                        <h2 className="section-title">Từ Vùng Đất Phú Yên</h2>
                    </div>
                    <div className="farm-grid">
                        {[
                            { src: 'https://images.unsplash.com/photo-1610632380989-7f4c06a38b0e?w=500&h=400&fit=crop', label: 'Vùng Cầu Đất, Đà Lạt', desc: 'Cà phê Arabica 1500m cao' },
                            { src: 'https://images.unsplash.com/photo-1617634754236-2942d1bcf2e0?w=500&h=400&fit=crop', label: 'Vùng Sơn Hòa, Phú Yên', desc: 'Gừng cay nồng đặc sản xứ Nẫu' },
                            { src: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&h=400&fit=crop', label: 'Phú Quốc, Kiên Giang', desc: 'Hồ tiêu GCI nổi tiếng thế giới' },
                        ].map((f, i) => (
                            <div key={i} className="farm-card">
                                <img src={f.src} alt={f.label} />
                                <div className="farm-overlay">
                                    <strong>{f.label}</strong>
                                    <span>{f.desc}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="about-cta section-sm">
                <div className="container">
                    <div className="about-cta-inner">
                        <div className="about-cta-content">
                            <h2 className="about-cta-title">Trải Nghiệm Hương Vị Đích Thực</h2>
                            <p>Khám phá bộ sưu tập cà phê rang xay, mứt gừng và hồ tiêu Phú Quốc nguyên chất của chúng tôi.</p>
                        </div>
                        <div className="about-cta-actions">
                            <Link to="/san-pham" className="btn btn-primary btn-lg" id="about-shop-btn">
                                Mua sắm ngay
                                <ArrowRight size={18} />
                            </Link>
                            <Link to="/lien-he" className="btn btn-outline btn-lg" id="about-contact-btn">
                                Liên hệ chúng tôi
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
