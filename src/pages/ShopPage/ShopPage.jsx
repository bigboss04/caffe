import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Grid, List, ChevronDown, X } from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../../data/products';
import ProductCard from '../../components/ProductCard/ProductCard';
import './ShopPage.css';

const SORT_OPTIONS = [
    { value: 'default', label: 'Mặc định' },
    { value: 'price-asc', label: 'Giá: Thấp đến cao' },
    { value: 'price-desc', label: 'Giá: Cao đến thấp' },
    { value: 'rating', label: 'Đánh giá cao nhất' },
    { value: 'newest', label: 'Mới nhất' },
];

export default function ShopPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [viewMode, setViewMode] = useState('grid');
    const [sortBy, setSortBy] = useState('default');
    const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

    const activeCategory = searchParams.get('category') || 'all';
    const searchQuery = searchParams.get('search') || '';

    const filteredProducts = useMemo(() => {
        let result = [...PRODUCTS];

        if (activeCategory !== 'all') {
            result = result.filter(p => p.category === activeCategory);
        }

        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(q) ||
                p.description.toLowerCase().includes(q)
            );
        }

        switch (sortBy) {
            case 'price-asc':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'newest':
                result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
                break;
            default:
                result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        }

        return result;
    }, [activeCategory, searchQuery, sortBy]);

    const setCategory = (catId) => {
        const params = new URLSearchParams(searchParams);
        if (catId === 'all') {
            params.delete('category');
        } else {
            params.set('category', catId);
        }
        params.delete('search');
        setSearchParams(params);
        setMobileFilterOpen(false);
    };

    const activeCategoryName = PRODUCT_CATEGORIES.find(c => c.id === activeCategory)?.name || 'Tất cả sản phẩm';

    return (
        <main className="shop-page">
            {/* Page header */}
            <section className="shop-hero">
                <div className="container">
                    <nav className="breadcrumb" aria-label="Điều hướng phân cấp">
                        <a href="/">Trang chủ</a>
                        <span>/</span>
                        <span>Sản phẩm</span>
                        {activeCategory !== 'all' && (
                            <>
                                <span>/</span>
                                <span>{activeCategoryName}</span>
                            </>
                        )}
                    </nav>
                    <h1 className="shop-hero-title">
                        {searchQuery ? `Kết quả tìm kiếm: "${searchQuery}"` : activeCategoryName}
                    </h1>
                    <p className="shop-hero-count">
                        {filteredProducts.length} sản phẩm
                    </p>
                </div>
            </section>

            <div className="container shop-container">
                {/* Sidebar */}
                <aside className={`shop-sidebar ${mobileFilterOpen ? 'open' : ''}`} aria-label="Bộ lọc sản phẩm">
                    <div className="sidebar-header">
                        <h2 className="sidebar-title">
                            <SlidersHorizontal size={16} />
                            Danh mục
                        </h2>
                        <button
                            className="sidebar-close"
                            onClick={() => setMobileFilterOpen(false)}
                            aria-label="Đóng bộ lọc"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    <nav>
                        <ul className="category-filter-list">
                            {PRODUCT_CATEGORIES.map((cat) => {
                                const count = cat.id === 'all'
                                    ? PRODUCTS.length
                                    : PRODUCTS.filter(p => p.category === cat.id).length;
                                return (
                                    <li key={cat.id}>
                                        <button
                                            className={`category-filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                                            onClick={() => setCategory(cat.id)}
                                            id={`filter-${cat.id}`}
                                            aria-pressed={activeCategory === cat.id}
                                        >
                                            <span className="cat-icon">{cat.icon}</span>
                                            <span className="cat-name">{cat.name}</span>
                                            <span className="cat-count">{count}</span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    {/* Info Box */}
                    <div className="sidebar-info">
                        <h3 className="sidebar-info-title">🚚 Miễn phí vận chuyển</h3>
                        <p>Đơn hàng từ 500.000đ được miễn phí vận chuyển toàn quốc.</p>
                    </div>

                    <div className="sidebar-info sidebar-info-cert">
                        <h3 className="sidebar-info-title">✅ Cam kết chất lượng</h3>
                        <p>100% nguyên chất, không phụ gia, không phẩm màu. Đổi trả trong 7 ngày.</p>
                    </div>
                </aside>

                {/* Mobile filter overlay */}
                {mobileFilterOpen && (
                    <div className="sidebar-overlay" onClick={() => setMobileFilterOpen(false)} aria-hidden="true" />
                )}

                {/* Main content */}
                <div className="shop-main">
                    {/* Toolbar */}
                    <div className="shop-toolbar">
                        <button
                            className="btn btn-outline btn-sm filter-toggle-btn"
                            onClick={() => setMobileFilterOpen(true)}
                            id="filter-toggle-btn"
                            aria-label="Mở bộ lọc"
                        >
                            <SlidersHorizontal size={16} />
                            Bộ lọc
                        </button>

                        <div className="toolbar-right">
                            {/* Sort */}
                            <div className="sort-select-wrapper">
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="sort-select"
                                    id="sort-select"
                                    aria-label="Sắp xếp sản phẩm"
                                >
                                    {SORT_OPTIONS.map(o => (
                                        <option key={o.value} value={o.value}>{o.label}</option>
                                    ))}
                                </select>
                                <ChevronDown size={14} className="sort-chevron" />
                            </div>

                            {/* View mode */}
                            <div className="view-toggle">
                                <button
                                    className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                                    onClick={() => setViewMode('grid')}
                                    aria-label="Hiển thị lưới"
                                    aria-pressed={viewMode === 'grid'}
                                >
                                    <Grid size={16} />
                                </button>
                                <button
                                    className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                                    onClick={() => setViewMode('list')}
                                    aria-label="Hiển thị danh sách"
                                    aria-pressed={viewMode === 'list'}
                                >
                                    <List size={16} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Active filters */}
                    {(activeCategory !== 'all' || searchQuery) && (
                        <div className="active-filters">
                            {activeCategory !== 'all' && (
                                <span className="active-filter-tag">
                                    {activeCategoryName}
                                    <button onClick={() => setCategory('all')} aria-label="Xóa bộ lọc danh mục">
                                        <X size={12} />
                                    </button>
                                </span>
                            )}
                            {searchQuery && (
                                <span className="active-filter-tag">
                                    Tìm: "{searchQuery}"
                                    <button
                                        onClick={() => {
                                            const p = new URLSearchParams(searchParams);
                                            p.delete('search');
                                            setSearchParams(p);
                                        }}
                                        aria-label="Xóa tìm kiếm"
                                    >
                                        <X size={12} />
                                    </button>
                                </span>
                            )}
                        </div>
                    )}

                    {/* Product grid */}
                    {filteredProducts.length === 0 ? (
                        <div className="shop-empty">
                            <div className="shop-empty-icon">🔍</div>
                            <h3>Không tìm thấy sản phẩm</h3>
                            <p>Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm.</p>
                            <button className="btn btn-primary" onClick={() => {
                                setSearchParams({});
                                setSortBy('default');
                            }}>
                                Xem tất cả
                            </button>
                        </div>
                    ) : (
                        <div className={`shop-products ${viewMode === 'list' ? 'list-view' : 'grid-view'}`}>
                            {filteredProducts.map(p => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
