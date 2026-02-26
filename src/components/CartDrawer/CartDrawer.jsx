import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/helpers';
import './CartDrawer.css';

export default function CartDrawer() {
    const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice, totalItems } = useCart();

    if (!isOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div className="cart-overlay" onClick={closeCart} aria-hidden="true" />

            {/* Drawer */}
            <div className="cart-drawer" role="dialog" aria-label="Giỏ hàng" aria-modal="true">
                {/* Header */}
                <div className="cart-header">
                    <div className="cart-header-left">
                        <ShoppingBag size={20} />
                        <h2 className="cart-title">Giỏ Hàng</h2>
                        {totalItems > 0 && (
                            <span className="cart-count">{totalItems} sản phẩm</span>
                        )}
                    </div>
                    <button
                        className="cart-close"
                        onClick={closeCart}
                        aria-label="Đóng giỏ hàng"
                        id="cart-close-btn"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Cart Items */}
                {items.length === 0 ? (
                    <div className="cart-empty">
                        <div className="cart-empty-icon">🛒</div>
                        <h3 className="cart-empty-title">Giỏ hàng trống</h3>
                        <p className="cart-empty-text">Hãy thêm sản phẩm vào giỏ hàng của bạn</p>
                        <Link to="/san-pham" className="btn btn-primary" onClick={closeCart} id="shop-now-btn">
                            Mua ngay
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="cart-items">
                            {items.map((item) => (
                                <div key={`${item.id}-${item.variantLabel}`} className="cart-item">
                                    <div className="cart-item-img">
                                        <img src={item.image} alt={item.name} loading="lazy" />
                                    </div>
                                    <div className="cart-item-info">
                                        <h4 className="cart-item-name">{item.name}</h4>
                                        <span className="cart-item-variant">{item.variantLabel}</span>
                                        <div className="cart-item-controls">
                                            <div className="qty-control">
                                                <button
                                                    className="qty-btn"
                                                    onClick={() => updateQuantity(item.id, item.variantLabel, item.quantity - 1)}
                                                    aria-label="Giảm số lượng"
                                                >
                                                    <Minus size={12} />
                                                </button>
                                                <span className="qty-value">{item.quantity}</span>
                                                <button
                                                    className="qty-btn"
                                                    onClick={() => updateQuantity(item.id, item.variantLabel, item.quantity + 1)}
                                                    aria-label="Tăng số lượng"
                                                >
                                                    <Plus size={12} />
                                                </button>
                                            </div>
                                            <span className="cart-item-price">
                                                {formatPrice(item.price * item.quantity)}
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                        className="cart-item-remove"
                                        onClick={() => removeItem(item.id, item.variantLabel)}
                                        aria-label="Xóa sản phẩm"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Cart Footer */}
                        <div className="cart-footer">
                            {/* Free shipping progress */}
                            {totalPrice < 500000 && (
                                <div className="shipping-progress">
                                    <p className="shipping-progress-text">
                                        🚚 Thêm <strong>{formatPrice(500000 - totalPrice)}</strong> để được miễn phí vận chuyển
                                    </p>
                                    <div className="shipping-bar">
                                        <div
                                            className="shipping-bar-fill"
                                            style={{ width: `${Math.min((totalPrice / 500000) * 100, 100)}%` }}
                                        />
                                    </div>
                                </div>
                            )}
                            {totalPrice >= 500000 && (
                                <div className="shipping-achieved">
                                    🎉 Bạn được miễn phí vận chuyển!
                                </div>
                            )}

                            <div className="cart-total">
                                <span className="cart-total-label">Tạm tính:</span>
                                <span className="cart-total-value">{formatPrice(totalPrice)}</span>
                            </div>

                            <Link
                                to="/thanh-toan"
                                className="btn btn-primary btn-lg cart-checkout-btn"
                                onClick={closeCart}
                                id="checkout-btn"
                            >
                                Thanh toán ngay
                            </Link>
                            <Link
                                to="/gio-hang"
                                className="btn btn-outline cart-view-btn"
                                onClick={closeCart}
                                id="view-cart-btn"
                            >
                                Xem giỏ hàng
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}
