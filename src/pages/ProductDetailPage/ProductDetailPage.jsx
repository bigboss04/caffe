import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Minus, Plus, Star, Shield, Truck, RefreshCw, ChevronRight, Check } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { formatPrice, getDiscountPercent, getStars } from '../../utils/helpers';
import ProductCard from '../../components/ProductCard/ProductCard';
import toast from 'react-hot-toast';
import './ProductDetailPage.css';

export default function ProductDetailPage() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const { addItem } = useCart();
    const product = PRODUCTS.find(p => p.slug === slug);

    const [selectedVariant, setSelectedVariant] = useState(product?.variants?.[0] || null);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');
    const [selectedImg, setSelectedImg] = useState(0);

    if (!product) {
        return (
            <main className="not-found-page">
                <div className="container">
                    <div className="not-found-content">
                        <div className="not-found-icon">☕</div>
                        <h1>Sản phẩm không tồn tại</h1>
                        <p>Sản phẩm bạn tìm kiếm có thể đã hết hàng hoặc không còn bán.</p>
                        <Link to="/san-pham" className="btn btn-primary btn-lg">
                            Xem tất cả sản phẩm
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    const currentPrice = selectedVariant ? selectedVariant.price : product.price;
    const discount = getDiscountPercent(currentPrice, product.originalPrice);
    const stars = getStars(product.rating);
    const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    const images = product.gallery || [product.image];

    const handleAddToCart = () => {
        addItem(product, selectedVariant, quantity);
        toast.success(
            <div>
                <strong>{product.name}</strong> x{quantity}
                <br />
                <small>Đã thêm vào giỏ hàng ✓</small>
            </div>,
            { icon: '☕' }
        );
    };

    const handleBuyNow = () => {
        addItem(product, selectedVariant, quantity);
        navigate('/thanh-toan');
    };

    return (
        <main className="product-detail-page">
            <div className="container">
                {/* Breadcrumb */}
                <nav className="breadcrumb-dark" aria-label="Điều hướng phân cấp">
                    <Link to="/">Trang chủ</Link>
                    <ChevronRight size={14} />
                    <Link to="/san-pham">Sản phẩm</Link>
                    <ChevronRight size={14} />
                    <span>{product.name}</span>
                </nav>

                {/* Main layout */}
                <div className="product-detail-grid">
                    {/* Images */}
                    <div className="product-images">
                        <div className="product-main-img">
                            <img
                                src={images[selectedImg]}
                                alt={product.name}
                                className="main-img"
                            />
                            {discount > 0 && (
                                <span className="img-discount-badge">-{discount}%</span>
                            )}
                        </div>
                        {images.length > 1 && (
                            <div className="product-img-thumbs">
                                {images.map((img, i) => (
                                    <button
                                        key={i}
                                        className={`thumb-btn ${selectedImg === i ? 'active' : ''}`}
                                        onClick={() => setSelectedImg(i)}
                                        aria-label={`Ảnh ${i + 1}`}
                                        aria-pressed={selectedImg === i}
                                    >
                                        <img src={img} alt={`${product.name} ảnh ${i + 1}`} />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Info */}
                    <div className="product-info">
                        {/* Category & badges */}
                        <div className="product-info-top">
                            <span className="product-info-cat">
                                {product.category === 'cafe-rang-xay' && '☕ Cà phê rang xay'}
                                {product.category === 'mut-gung' && '🫙 Mứt gừng'}
                                {product.category === 'ho-tieu' && '🌶️ Hồ tiêu'}
                                {product.category === 'ca-phe-nhan' && '🌱 Cà phê nhân'}
                            </span>
                            {product.isNew && <span className="badge badge-new">Mới</span>}
                        </div>

                        <h1 className="product-detail-name">{product.name}</h1>

                        {/* Rating */}
                        <div className="product-rating-row">
                            <div className="stars" aria-label={`${product.rating} sao`}>
                                {stars.map((type, i) => (
                                    <Star key={i} size={16} className={`star-icon star-${type}`} />
                                ))}
                            </div>
                            <span className="product-rating-value">{product.rating}</span>
                            <span className="product-rating-count">({product.reviews} đánh giá)</span>
                            <span className="product-stock">
                                {product.stock > 0 ? (
                                    <><Check size={14} style={{ color: 'var(--color-success)' }} /> Còn {product.stock} sản phẩm</>
                                ) : (
                                    'Hết hàng'
                                )}
                            </span>
                        </div>

                        {/* Price */}
                        <div className="product-price-block">
                            <span className="product-price-current">{formatPrice(currentPrice)}</span>
                            {product.originalPrice && product.originalPrice > currentPrice && (
                                <>
                                    <span className="product-price-original">{formatPrice(product.originalPrice)}</span>
                                    <span className="product-price-saved">
                                        Tiết kiệm {formatPrice(product.originalPrice - currentPrice)}
                                    </span>
                                </>
                            )}
                        </div>

                        {/* Short description */}
                        <p className="product-short-desc">{product.description}</p>

                        {/* Variants */}
                        {product.variants && product.variants.length > 1 && (
                            <div className="product-variants">
                                <label className="variant-label">
                                    Quy cách: <strong>{selectedVariant?.label}</strong>
                                </label>
                                <div className="variant-options">
                                    {product.variants.map((v) => (
                                        <button
                                            key={v.label}
                                            className={`variant-option ${selectedVariant?.label === v.label ? 'active' : ''}`}
                                            onClick={() => setSelectedVariant(v)}
                                            aria-label={`Chọn ${v.label} - ${formatPrice(v.price)}`}
                                            aria-pressed={selectedVariant?.label === v.label}
                                        >
                                            <span>{v.label}</span>
                                            <span className="variant-price">{formatPrice(v.price)}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Quantity + Add to cart */}
                        <div className="product-purchase">
                            <div className="qty-selector">
                                <button
                                    className="qty-selector-btn"
                                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                    aria-label="Giảm số lượng"
                                    disabled={quantity <= 1}
                                >
                                    <Minus size={16} />
                                </button>
                                <span className="qty-selector-val">{quantity}</span>
                                <button
                                    className="qty-selector-btn"
                                    onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                                    aria-label="Tăng số lượng"
                                    disabled={quantity >= product.stock}
                                >
                                    <Plus size={16} />
                                </button>
                            </div>

                            <button
                                className="btn btn-primary btn-lg product-add-to-cart"
                                onClick={handleAddToCart}
                                disabled={product.stock === 0}
                                id="add-to-cart-detail-btn"
                            >
                                <ShoppingCart size={18} />
                                Thêm vào giỏ
                            </button>

                            <button
                                className="btn btn-dark btn-lg product-buy-now"
                                onClick={handleBuyNow}
                                disabled={product.stock === 0}
                                id="buy-now-btn"
                            >
                                Mua ngay
                            </button>
                        </div>

                        {/* Trust badges */}
                        <div className="trust-badges">
                            <div className="trust-badge">
                                <Truck size={18} />
                                <span>Miễn phí vận chuyển từ 500K</span>
                            </div>
                            <div className="trust-badge">
                                <Shield size={18} />
                                <span>Cam kết 100% nguyên chất</span>
                            </div>
                            <div className="trust-badge">
                                <RefreshCw size={18} />
                                <span>Đổi trả trong 7 ngày</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="product-tabs">
                    <div className="tab-nav" role="tablist">
                        {['description', 'details', 'reviews'].map((tab) => (
                            <button
                                key={tab}
                                role="tab"
                                aria-selected={activeTab === tab}
                                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab)}
                                id={`tab-${tab}`}
                            >
                                {tab === 'description' && 'Mô tả'}
                                {tab === 'details' && 'Thông tin chi tiết'}
                                {tab === 'reviews' && `Đánh giá (${product.reviews})`}
                            </button>
                        ))}
                    </div>

                    <div className="tab-content" role="tabpanel">
                        {activeTab === 'description' && (
                            <div className="tab-description">
                                <p className="tab-text">{product.description}</p>
                                {product.details?.tasteNotes && (
                                    <div className="taste-notes">
                                        <h3>🎨 Ghi chú hương vị</h3>
                                        <p>{product.details.tasteNotes}</p>
                                    </div>
                                )}
                                {product.details?.brewMethods && (
                                    <div className="brew-methods">
                                        <h3>☕ Phương pháp pha phù hợp</h3>
                                        <div className="brew-list">
                                            {product.details.brewMethods.map(m => (
                                                <span key={m} className="brew-tag">{m}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'details' && (
                            <div className="tab-details">
                                <table className="details-table">
                                    <tbody>
                                        {Object.entries(product.details || {}).map(([key, value]) => {
                                            if (Array.isArray(value) || typeof value === 'boolean') return null;
                                            const labels = {
                                                origin: 'Xuất xứ',
                                                roastLevel: 'Mức rang',
                                                process: 'Sơ chế',
                                                altitude: 'Độ cao',
                                                weight: 'Trọng lượng',
                                                shelf: 'Hạn sử dụng',
                                                certification: 'Chứng nhận',
                                                moisture: 'Độ ẩm',
                                                screen: 'Kích cỡ hạt',
                                                ingredients: 'Thành phần',
                                                packaging: 'Đóng gói',
                                                type: 'Loại sản phẩm',
                                            };
                                            return labels[key] ? (
                                                <tr key={key}>
                                                    <td className="detail-key">{labels[key]}</td>
                                                    <td className="detail-val">{value}</td>
                                                </tr>
                                            ) : null;
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {activeTab === 'reviews' && (
                            <div className="tab-reviews">
                                <div className="reviews-summary">
                                    <div className="reviews-score">
                                        <span className="score-big">{product.rating}</span>
                                        <div className="score-stars">
                                            {'★'.repeat(Math.round(product.rating))}
                                        </div>
                                        <span className="score-label">{product.reviews} đánh giá</span>
                                    </div>
                                    <div className="reviews-bars">
                                        {[5, 4, 3, 2, 1].map(n => (
                                            <div key={n} className="review-bar-row">
                                                <span className="bar-label">{n}★</span>
                                                <div className="review-bar">
                                                    <div
                                                        className="review-bar-fill"
                                                        style={{ width: `${n === 5 ? 75 : n === 4 ? 15 : n === 3 ? 7 : 3}%` }}
                                                    />
                                                </div>
                                                <span className="bar-pct">{n === 5 ? '75' : n === 4 ? '15' : n === 3 ? '7' : n === 2 ? '2' : '1'}%</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Related */}
                {relatedProducts.length > 0 && (
                    <section className="related-products" aria-labelledby="related-heading">
                        <div className="section-header" style={{ textAlign: 'left', marginBottom: 'var(--space-8)' }}>
                            <span className="section-label">Sản phẩm liên quan</span>
                            <h2 className="section-title" id="related-heading">Có Thể Bạn Thích</h2>
                        </div>
                        <div className="related-grid">
                            {relatedProducts.map(p => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </main>
    );
}
