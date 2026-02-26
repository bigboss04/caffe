import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
import './Footer.css';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer" role="contentinfo">
            {/* Main footer */}
            <div className="footer-main">
                <div className="container">
                    <div className="footer-grid">
                        {/* Brand */}
                        <div className="footer-brand">
                            <Link to="/" className="footer-logo">
                                <span className="footer-logo-icon">☕</span>
                                <div>
                                    <span className="footer-logo-name">Nông Sản Phú Yên</span>
                                    <span className="footer-logo-tag">Premium Quality</span>
                                </div>
                            </Link>
                            <p className="footer-desc">
                                Chúng tôi mang đến cà phê rang xay nguyên chất, mứt gừng Phú Yên
                                và hồ tiêu Phú Quốc chất lượng cao — trực tiếp từ vùng nguyên liệu
                                đến tay người tiêu dùng.
                            </p>
                            <div className="footer-social">
                                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Facebook">
                                    <Facebook size={18} />
                                </a>
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Instagram">
                                    <Instagram size={18} />
                                </a>
                                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Youtube">
                                    <Youtube size={18} />
                                </a>
                            </div>
                        </div>

                        {/* Products */}
                        <div className="footer-col">
                            <h3 className="footer-col-title">Sản Phẩm</h3>
                            <ul className="footer-links">
                                <li><Link to="/san-pham?category=cafe-rang-xay">Cà Phê Rang Xay</Link></li>
                                <li><Link to="/san-pham?category=mut-gung">Mứt Gừng Phú Yên</Link></li>
                                <li><Link to="/san-pham?category=ho-tieu">Hồ Tiêu Phú Quốc</Link></li>
                                <li><Link to="/san-pham?category=ca-phe-nhan">Cà Phê Nhân Xanh</Link></li>
                                <li><Link to="/san-pham">Tất Cả Sản Phẩm</Link></li>
                            </ul>
                        </div>

                        {/* Company */}
                        <div className="footer-col">
                            <h3 className="footer-col-title">Về Chúng Tôi</h3>
                            <ul className="footer-links">
                                <li><Link to="/ve-chung-toi">Câu Chuyện</Link></li>
                                <li><Link to="/blog">Blog & Kiến Thức</Link></li>
                                <li><Link to="/chinh-sach-bao-mat">Chính Sách Bảo Mật</Link></li>
                                <li><Link to="/chinh-sach-doi-tra">Chính Sách Đổi Trả</Link></li>
                                <li><Link to="/lien-he">Liên Hệ</Link></li>
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className="footer-col">
                            <h3 className="footer-col-title">Liên Hệ</h3>
                            <ul className="footer-contact-list">
                                <li>
                                    <Phone size={15} />
                                    <a href="tel:0912345678">0912 345 678</a>
                                </li>
                                <li>
                                    <Mail size={15} />
                                    <a href="mailto:chaobuoi@nongsan.vn">chaobuoi@nongsan.vn</a>
                                </li>
                                <li>
                                    <MapPin size={15} />
                                    <address>123 Nguyễn Văn Linh, TP. Tuy Hòa, Phú Yên</address>
                                </li>
                            </ul>
                            <div className="footer-hours">
                                <strong>Giờ làm việc:</strong>
                                <span>Thứ 2 – Thứ 7: 8:00 – 18:00</span>
                                <span>Chủ nhật: 8:00 – 12:00</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Certifications */}
            <div className="footer-certs">
                <div className="container">
                    <div className="certs-inner">
                        <div className="cert-item">
                            <span className="cert-icon">🌿</span>
                            <span>Hữu cơ</span>
                        </div>
                        <div className="cert-item">
                            <span className="cert-icon">🏅</span>
                            <span>4C Certified</span>
                        </div>
                        <div className="cert-item">
                            <span className="cert-icon">🔬</span>
                            <span>ISO 22000</span>
                        </div>
                        <div className="cert-item">
                            <span className="cert-icon">✅</span>
                            <span>VSATP</span>
                        </div>
                        <div className="cert-item">
                            <span className="cert-icon">🌐</span>
                            <span>FDA Compliant</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-inner">
                        <p className="footer-copyright">
                            © {year} Nông Sản Phú Yên. Bảo lưu mọi quyền.
                        </p>
                        <div className="footer-payment">
                            <span className="payment-icon" title="Visa">💳</span>
                            <span className="payment-icon" title="MoMo">💜</span>
                            <span className="payment-icon" title="ZaloPay">🟦</span>
                            <span className="payment-icon" title="Cash on Delivery">💵</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
