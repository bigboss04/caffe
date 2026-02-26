import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ShoppingCart, Eye, Star, Zap } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice, getDiscountPercent, getBadgeClass, getStars } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './ProductCard.css';

export default function ProductCard({ product }) {
    const [selectedVariant, setSelectedVariant] = useState(product.variants?.[0] || null);
    const { addItem } = useCart();

    const currentPrice = selectedVariant ? selectedVariant.price : product.price;
    const discount = getDiscountPercent(currentPrice, product.originalPrice);
    const stars = getStars(product.rating);

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addItem(product, selectedVariant);
        toast.success(
            <div>
                <strong>{product.name}</strong>
                <br />
                <small>Đã thêm vào giỏ hàng ✓</small>
            </div>,
            { icon: '☕' }
        );
    };

    return (
        <article className="product-card">
            {/* Image */}
            <div className="product-card-img-wrapper">
                <Link to={`/san-pham/${product.slug}`} className="product-card-img-link" aria-label={`Xem ${product.name}`}>
                    <img
                        src={product.image}
                        alt={product.name}
                        className="product-card-img"
                        loading="lazy"
                    />
                </Link>

                {/* Badges */}
                <div className="product-card-badges">
                    {product.badge && (
                        <span className={`badge ${getBadgeClass(product.badgeType)}`}>
                            {product.badge}
                        </span>
                    )}
                    {discount > 0 && (
                        <span className="badge badge-sale">-{discount}%</span>
                    )}
                </div>

                {/* Hover Actions */}
                <div className="product-card-actions">
                    <Link
                        to={`/san-pham/${product.slug}`}
                        className="product-action-btn"
                        aria-label="Xem chi tiết"
                    >
                        <Eye size={16} />
                    </Link>
                    <button
                        className="product-action-btn product-action-cart"
                        onClick={handleAddToCart}
                        aria-label="Thêm vào giỏ hàng"
                    >
                        <Zap size={16} />
                    </button>
                </div>

                {/* Out of stock overlay */}
                {product.stock === 0 && (
                    <div className="product-card-oos">
                        <span>Hết hàng</span>
                    </div>
                )}
            </div>

            {/* Info */}
            <div className="product-card-body">
                {/* Category */}
                <span className="product-card-category">
                    {product.category === 'cafe-rang-xay' && '☕ Cà phê rang xay'}
                    {product.category === 'mut-gung' && '🫙 Mứt gừng'}
                    {product.category === 'ho-tieu' && '🌶️ Hồ tiêu'}
                    {product.category === 'ca-phe-nhan' && '🌱 Cà phê nhân'}
                </span>

                {/* Name */}
                <h3 className="product-card-name">
                    <Link to={`/san-pham/${product.slug}`}>{product.name}</Link>
                </h3>

                {/* Rating */}
                <div className="product-card-rating">
                    <div className="stars" aria-label={`${product.rating} sao`}>
                        {stars.map((type, i) => (
                            <Star
                                key={i}
                                size={13}
                                className={`star-icon star-${type}`}
                            />
                        ))}
                    </div>
                    <span className="rating-count">({product.reviews})</span>
                </div>

                {/* Variants */}
                {product.variants && product.variants.length > 1 && (
                    <div className="product-card-variants">
                        {product.variants.map((v) => (
                            <button
                                key={v.label}
                                className={`variant-btn ${selectedVariant?.label === v.label ? 'active' : ''}`}
                                onClick={() => setSelectedVariant(v)}
                                aria-label={`Chọn ${v.label}`}
                                aria-pressed={selectedVariant?.label === v.label}
                            >
                                {v.label}
                            </button>
                        ))}
                    </div>
                )}

                {/* Price */}
                <div className="product-card-price">
                    <span className="price-current">{formatPrice(currentPrice)}</span>
                    {product.originalPrice && product.originalPrice > currentPrice && (
                        <span className="price-original">{formatPrice(product.originalPrice)}</span>
                    )}
                </div>

                {/* Add to cart */}
                <button
                    className="btn btn-primary product-add-btn"
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    id={`add-to-cart-${product.id}`}
                >
                    <ShoppingCart size={16} />
                    {product.stock === 0 ? 'Hết hàng' : 'Thêm vào giỏ'}
                </button>
            </div>
        </article>
    );
}
