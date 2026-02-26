import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search, Phone, ChevronDown } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './Header.css';

const NAV_LINKS = [
    {
        label: 'Cà Phê Rang Xay',
        href: '/san-pham?category=cafe-rang-xay',
        children: [
            { label: 'Arabica Nguyên Chất', href: '/san-pham?category=cafe-rang-xay&type=arabica' },
            { label: 'Robusta Premium', href: '/san-pham?category=cafe-rang-xay&type=robusta' },
            { label: 'Phin Blend', href: '/san-pham?category=cafe-rang-xay&type=phin' },
            { label: 'Espresso Blend', href: '/san-pham?category=cafe-rang-xay&type=espresso' },
            { label: 'Gói 1kg (Kinh Doanh)', href: '/san-pham?category=cafe-rang-xay&type=business' },
        ],
    },
    {
        label: 'Mứt Gừng Phú Yên',
        href: '/san-pham?category=mut-gung',
        children: [
            { label: 'Mứt Gừng Truyền Thống', href: '/san-pham?category=mut-gung&type=truyen-thong' },
            { label: 'Mứt Gừng Dẻo', href: '/san-pham?category=mut-gung&type=deo' },
            { label: 'Trà Gừng Hòa Tan', href: '/san-pham?category=mut-gung&type=tra' },
        ],
    },
    {
        label: 'Hồ Tiêu',
        href: '/san-pham?category=ho-tieu',
        children: [
            { label: 'Tiêu Đen Nguyên Hạt', href: '/san-pham?category=ho-tieu&type=den' },
            { label: 'Tiêu Xanh Tươi', href: '/san-pham?category=ho-tieu&type=xanh' },
            { label: 'Tiêu Trắng Xay Mịn', href: '/san-pham?category=ho-tieu&type=trang' },
        ],
    },
    {
        label: 'Cà Phê Nhân Xanh',
        href: '/san-pham?category=ca-phe-nhan',
    },
    { label: 'Về Chúng Tôi', href: '/ve-chung-toi' },
    { label: 'Blog', href: '/blog' },
];

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeDropdown, setActiveDropdown] = useState(null);
    const { totalItems, toggleCart } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 60);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/san-pham?search=${encodeURIComponent(searchQuery.trim())}`);
            setSearchOpen(false);
            setSearchQuery('');
        }
    };

    return (
        <>
            {/* Top bar */}
            <div className="header-topbar">
                <div className="container">
                    <div className="topbar-inner">
                        <span className="topbar-text">
                            🚚 Miễn phí vận chuyển đơn hàng từ 500.000đ | 📦 Giao hàng toàn quốc
                        </span>
                        <div className="topbar-right">
                            <a href="tel:0912345678" className="topbar-contact">
                                <Phone size={13} />
                                <span>0912 345 678</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main header */}
            <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
                <div className="container">
                    <div className="header-inner">
                        {/* Logo */}
                        <Link to="/" className="logo" onClick={() => setMobileOpen(false)}>
                            <div className="logo-icon">☕</div>
                            <div className="logo-text">
                                <span className="logo-name">Nông Sản</span>
                                <span className="logo-sub">Phú Yên</span>
                            </div>
                        </Link>

                        {/* Desktop Nav */}
                        <nav className="header-nav" aria-label="Điều hướng chính">
                            {NAV_LINKS.map((link) => (
                                <div
                                    key={link.href}
                                    className="nav-item"
                                    onMouseEnter={() => link.children && setActiveDropdown(link.href)}
                                    onMouseLeave={() => setActiveDropdown(null)}
                                >
                                    <Link
                                        to={link.href}
                                        className="nav-link"
                                    >
                                        {link.label}
                                        {link.children && <ChevronDown size={14} className="nav-chevron" />}
                                    </Link>
                                    {link.children && activeDropdown === link.href && (
                                        <div className="dropdown">
                                            {link.children.map((child) => (
                                                <Link
                                                    key={child.href}
                                                    to={child.href}
                                                    className="dropdown-item"
                                                    onClick={() => setActiveDropdown(null)}
                                                >
                                                    {child.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </nav>

                        {/* Header Actions */}
                        <div className="header-actions">
                            <button
                                className="action-btn"
                                onClick={() => setSearchOpen(!searchOpen)}
                                aria-label="Tìm kiếm"
                                id="search-toggle-btn"
                            >
                                <Search size={20} />
                            </button>
                            <button
                                className="action-btn cart-btn"
                                onClick={toggleCart}
                                aria-label="Giỏ hàng"
                                id="cart-toggle-btn"
                            >
                                <ShoppingCart size={20} />
                                {totalItems > 0 && (
                                    <span className="cart-badge">{totalItems > 99 ? '99+' : totalItems}</span>
                                )}
                            </button>
                            <button
                                className="mobile-menu-btn"
                                onClick={() => setMobileOpen(!mobileOpen)}
                                aria-label="Menu di động"
                                aria-expanded={mobileOpen}
                                id="mobile-menu-btn"
                            >
                                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Search Bar */}
                {searchOpen && (
                    <div className="search-bar">
                        <div className="container">
                            <form onSubmit={handleSearch} className="search-form" role="search">
                                <Search size={18} className="search-icon" />
                                <input
                                    type="search"
                                    placeholder="Tìm cà phê, mứt gừng, hồ tiêu..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    autoFocus
                                    className="search-input"
                                    id="search-input"
                                    aria-label="Từ khóa tìm kiếm"
                                />
                                <button type="submit" className="btn btn-primary btn-sm" id="search-submit-btn">
                                    Tìm kiếm
                                </button>
                                <button
                                    type="button"
                                    className="search-close"
                                    onClick={() => setSearchOpen(false)}
                                    aria-label="Đóng tìm kiếm"
                                >
                                    <X size={18} />
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </header>

            {/* Mobile Nav */}
            <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`} aria-hidden={!mobileOpen}>
                <nav className="mobile-nav-menu">
                    {NAV_LINKS.map((link) => (
                        <div key={link.href} className="mobile-nav-group">
                            <Link
                                to={link.href}
                                className="mobile-nav-link"
                                onClick={() => setMobileOpen(false)}
                            >
                                {link.label}
                            </Link>
                            {link.children && (
                                <div className="mobile-nav-children">
                                    {link.children.map((child) => (
                                        <Link
                                            key={child.href}
                                            to={child.href}
                                            className="mobile-nav-child"
                                            onClick={() => setMobileOpen(false)}
                                        >
                                            {child.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </nav>
                <div className="mobile-nav-footer">
                    <a href="tel:0912345678" className="btn btn-outline">
                        <Phone size={16} />
                        Gọi ngay: 0912 345 678
                    </a>
                </div>
            </div>

            {/* Mobile overlay */}
            {mobileOpen && (
                <div
                    className="mobile-overlay"
                    onClick={() => setMobileOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* Header spacer */}
            <div className="header-spacer" />
        </>
    );
}
