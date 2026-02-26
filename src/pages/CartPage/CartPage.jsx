import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/helpers';
import './CartPage.css';

export default function CartPage() {
    const { items, removeItem, updateQuantity, totalPrice, totalItems, clearCart } = useCart();

    if (items.length === 0) {
        return (
            <main className="cart-page">
                <div className="container">
                    <h1 className="cart-page-title">Giỏ Hàng</h1>
                    <div className="cart-page-empty">
                        <div className="cart-empty-icon">🛒</div>
                        <h2>Giỏ hàng của bạn đang trống</h2>
                        <p>Hãy thêm những sản phẩm tuyệt vời vào giỏ hàng!</p>
                        <Link to="/san-pham" className="btn btn-primary btn-lg" id="empty-cart-shop-btn">
                            <ShoppingBag size={18} />
                            Mua ngay
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    const shippingFee = totalPrice >= 500000 ? 0 : 30000;
    const grandTotal = totalPrice + shippingFee;

    return (
        <main className="cart-page">
            <div className="container">
                <div className="cart-page-header">
                    <h1 className="cart-page-title">
                        Giỏ Hàng <span>({totalItems} sản phẩm)</span>
                    </h1>
                    <button
                        className="clear-cart-btn"
                        onClick={clearCart}
                        id="clear-cart-btn"
                    >
                        Xóa tất cả
                    </button>
                </div>

                <div className="cart-page-grid">
                    {/* Items */}
                    <div className="cart-items-table">
                        <div className="cart-table-header">
                            <span>Sản phẩm</span>
                            <span>Đơn giá</span>
                            <span>Số lượng</span>
                            <span>Thành tiền</span>
                            <span />
                        </div>

                        {items.map((item) => (
                            <div key={`${item.id}-${item.variantLabel}`} className="cart-table-row">
                                <div className="cart-product-cell">
                                    <img src={item.image} alt={item.name} className="cart-product-img" />
                                    <div className="cart-product-info">
                                        <h3 className="cart-product-name">{item.name}</h3>
                                        <span className="cart-product-variant">{item.variantLabel}</span>
                                    </div>
                                </div>
                                <div className="cart-unit-price">{formatPrice(item.price)}</div>
                                <div className="cart-qty-cell">
                                    <div className="qty-control-table">
                                        <button
                                            className="qty-btn-table"
                                            onClick={() => updateQuantity(item.id, item.variantLabel, item.quantity - 1)}
                                            aria-label="Giảm"
                                        >
                                            <Minus size={12} />
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button
                                            className="qty-btn-table"
                                            onClick={() => updateQuantity(item.id, item.variantLabel, item.quantity + 1)}
                                            aria-label="Tăng"
                                        >
                                            <Plus size={12} />
                                        </button>
                                    </div>
                                </div>
                                <div className="cart-item-total">{formatPrice(item.price * item.quantity)}</div>
                                <button
                                    className="cart-remove-btn"
                                    onClick={() => removeItem(item.id, item.variantLabel)}
                                    aria-label="Xóa"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}

                        <div className="cart-table-footer">
                            <Link to="/san-pham" className="btn btn-outline btn-sm" id="continue-shopping-btn">
                                <ArrowLeft size={16} />
                                Tiếp tục mua hàng
                            </Link>
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="cart-summary">
                        <h2 className="summary-title">Tóm Tắt Đơn Hàng</h2>

                        <div className="summary-rows">
                            <div className="summary-row">
                                <span>Tạm tính</span>
                                <span>{formatPrice(totalPrice)}</span>
                            </div>
                            <div className="summary-row">
                                <span>Phí vận chuyển</span>
                                <span className={shippingFee === 0 ? 'free-shipping' : ''}>
                                    {shippingFee === 0 ? 'Miễn phí' : formatPrice(shippingFee)}
                                </span>
                            </div>
                            {shippingFee > 0 && (
                                <div className="shipping-note">
                                    Mua thêm {formatPrice(500000 - totalPrice)} để được miễn phí vận chuyển
                                </div>
                            )}
                        </div>

                        <div className="summary-divider" />
                        <div className="summary-total">
                            <span>Tổng cộng</span>
                            <span className="summary-total-price">{formatPrice(grandTotal)}</span>
                        </div>

                        <Link to="/thanh-toan" className="btn btn-primary btn-lg checkout-main-btn" id="proceed-checkout-btn">
                            Tiến hành thanh toán
                        </Link>

                        <div className="payment-methods">
                            <p>Chúng tôi chấp nhận:</p>
                            <div className="payment-icons">
                                <span title="Tiền mặt">💵 COD</span>
                                <span title="Chuyển khoản">🏦 Banking</span>
                                <span title="MoMo">💜 MoMo</span>
                                <span title="ZaloPay">🟦 Zalo</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
