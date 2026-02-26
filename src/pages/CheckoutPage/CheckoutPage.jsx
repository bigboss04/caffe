import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './CheckoutPage.css';

const VIETNAM_CITIES = [
    'Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ',
    'Đà Lạt', 'Nha Trang', 'Vũng Tàu', 'Huế', 'Phú Yên', 'Bình Định',
    'Đắk Lắk', 'Gia Lai', 'Kon Tum', 'Kiên Giang', 'Lâm Đồng',
];

export default function CheckoutPage() {
    const { items, totalPrice, clearCart } = useCart();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState('cod');
    const [form, setForm] = useState({
        name: '', phone: '', email: '', city: '', address: '', note: '',
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const shippingFee = totalPrice >= 500000 ? 0 : 30000;
    const grandTotal = totalPrice + shippingFee;

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Vui lòng nhập họ tên';
        if (!/^(0[3|5|7|8|9])+([0-9]{8})$/.test(form.phone)) e.phone = 'Số điện thoại không hợp lệ';
        if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email không hợp lệ';
        if (!form.city) e.city = 'Vui lòng chọn tỉnh/thành phố';
        if (!form.address.trim()) e.address = 'Vui lòng nhập địa chỉ';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleChange = (e) => {
        setForm(f => ({ ...f, [e.target.name]: e.target.value }));
        if (errors[e.target.name]) {
            setErrors(er => ({ ...er, [e.target.name]: '' }));
        }
    };

    const handleNextStep = (e) => {
        e.preventDefault();
        if (validate()) setStep(2);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise(r => setTimeout(r, 1500));
        clearCart();
        toast.success('Đặt hàng thành công! Chúng tôi sẽ liên hệ xác nhận sớm nhất.');
        navigate('/dat-hang-thanh-cong');
        setIsSubmitting(false);
    };

    if (items.length === 0) {
        return (
            <main className="checkout-page">
                <div className="container">
                    <div className="checkout-empty">
                        <div>🛒</div>
                        <h2>Giỏ hàng trống</h2>
                        <button className="btn btn-primary" onClick={() => navigate('/san-pham')}>
                            Mua ngay
                        </button>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="checkout-page">
            <div className="container">
                <h1 className="checkout-title">Thanh Toán</h1>

                {/* Progress steps */}
                <div className="checkout-steps" role="list">
                    {['Thông tin giao hàng', 'Xác nhận & Thanh toán'].map((s, i) => (
                        <div key={i} className={`checkout-step ${step > i + 1 ? 'done' : ''} ${step === i + 1 ? 'active' : ''}`} role="listitem">
                            <div className="step-circle">
                                {step > i + 1 ? <Check size={14} /> : i + 1}
                            </div>
                            <span className="step-label">{s}</span>
                            {i < 1 && <ChevronRight size={16} className="step-sep" />}
                        </div>
                    ))}
                </div>

                <div className="checkout-grid">
                    {/* Left: Forms */}
                    <div className="checkout-form-area">
                        {step === 1 && (
                            <form onSubmit={handleNextStep} className="checkout-form" noValidate>
                                <div className="form-section">
                                    <h2 className="form-section-title">Thông tin người nhận</h2>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="name" className="form-label">Họ và tên *</label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={form.name}
                                                onChange={handleChange}
                                                placeholder="Nguyễn Văn A"
                                                className={`form-input ${errors.name ? 'error' : ''}`}
                                                autoComplete="name"
                                            />
                                            {errors.name && <span className="form-error">{errors.name}</span>}
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="phone" className="form-label">Số điện thoại *</label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={form.phone}
                                                onChange={handleChange}
                                                placeholder="0912 345 678"
                                                className={`form-input ${errors.phone ? 'error' : ''}`}
                                                autoComplete="tel"
                                            />
                                            {errors.phone && <span className="form-error">{errors.phone}</span>}
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="email" className="form-label">Email (không bắt buộc)</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            placeholder="example@email.com"
                                            className={`form-input ${errors.email ? 'error' : ''}`}
                                            autoComplete="email"
                                        />
                                        {errors.email && <span className="form-error">{errors.email}</span>}
                                    </div>
                                </div>

                                <div className="form-section">
                                    <h2 className="form-section-title">Địa chỉ giao hàng</h2>
                                    <div className="form-group">
                                        <label htmlFor="city" className="form-label">Tỉnh/Thành phố *</label>
                                        <select
                                            id="city"
                                            name="city"
                                            value={form.city}
                                            onChange={handleChange}
                                            className={`form-input form-select ${errors.city ? 'error' : ''}`}
                                        >
                                            <option value="">-- Chọn tỉnh/thành phố --</option>
                                            {VIETNAM_CITIES.map(c => (
                                                <option key={c} value={c}>{c}</option>
                                            ))}
                                        </select>
                                        {errors.city && <span className="form-error">{errors.city}</span>}
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="address" className="form-label">Địa chỉ chi tiết *</label>
                                        <input
                                            type="text"
                                            id="address"
                                            name="address"
                                            value={form.address}
                                            onChange={handleChange}
                                            placeholder="Số nhà, tên đường, phường/xã, quận/huyện"
                                            className={`form-input ${errors.address ? 'error' : ''}`}
                                            autoComplete="street-address"
                                        />
                                        {errors.address && <span className="form-error">{errors.address}</span>}
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="note" className="form-label">Ghi chú đơn hàng</label>
                                        <textarea
                                            id="note"
                                            name="note"
                                            value={form.note}
                                            onChange={handleChange}
                                            placeholder="Ghi chú về đơn hàng, ví dụ: thời gian hay chỉ dẫn địa điểm giao hàng..."
                                            className="form-input form-textarea"
                                            rows={3}
                                        />
                                    </div>
                                </div>

                                <button type="submit" className="btn btn-primary btn-lg checkout-next-btn" id="checkout-next-btn">
                                    Tiếp tục
                                    <ChevronRight size={18} />
                                </button>
                            </form>
                        )}

                        {step === 2 && (
                            <form onSubmit={handleSubmit} className="checkout-form">
                                {/* Shipping info summary */}
                                <div className="form-section shipping-summary">
                                    <div className="shipping-summary-header">
                                        <h2 className="form-section-title" style={{ marginBottom: 0 }}>Thông tin giao hàng</h2>
                                        <button type="button" className="edit-info-btn" onClick={() => setStep(1)}>
                                            Chỉnh sửa
                                        </button>
                                    </div>
                                    <div className="shipping-info-display">
                                        <p><strong>{form.name}</strong> | {form.phone}</p>
                                        <p>{form.address}, {form.city}</p>
                                        {form.email && <p>{form.email}</p>}
                                        {form.note && <p className="info-note">📝 {form.note}</p>}
                                    </div>
                                </div>

                                {/* Payment methods */}
                                <div className="form-section">
                                    <h2 className="form-section-title">Phương thức thanh toán</h2>
                                    <div className="payment-options">
                                        {[
                                            { id: 'cod', icon: '💵', label: 'Thanh toán khi nhận hàng (COD)', desc: 'Thanh toán bằng tiền mặt khi nhận hàng' },
                                            { id: 'bank', icon: '🏦', label: 'Chuyển khoản ngân hàng', desc: 'Techcombank | 19022568686868 | Nguyen Van A' },
                                            { id: 'momo', icon: '💜', label: 'Ví MoMo', desc: 'Quét mã QR để thanh toán' },
                                        ].map(pm => (
                                            <label
                                                key={pm.id}
                                                className={`payment-option ${paymentMethod === pm.id ? 'active' : ''}`}
                                                htmlFor={`pay-${pm.id}`}
                                            >
                                                <input
                                                    type="radio"
                                                    id={`pay-${pm.id}`}
                                                    name="payment"
                                                    value={pm.id}
                                                    checked={paymentMethod === pm.id}
                                                    onChange={() => setPaymentMethod(pm.id)}
                                                    className="sr-only"
                                                />
                                                <span className="pay-icon">{pm.icon}</span>
                                                <div className="pay-info">
                                                    <strong>{pm.label}</strong>
                                                    <small>{pm.desc}</small>
                                                </div>
                                                <div className={`pay-radio ${paymentMethod === pm.id ? 'checked' : ''}`} />
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="checkout-actions">
                                    <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>
                                        Quay lại
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-lg"
                                        disabled={isSubmitting}
                                        id="place-order-btn"
                                    >
                                        {isSubmitting ? (
                                            <><span className="spinner" />Đang xử lý...</>
                                        ) : (
                                            <>✓ Đặt hàng ngay</>
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>

                    {/* Right: Order summary */}
                    <div className="checkout-order-summary">
                        <h2 className="summary-title">Đơn hàng của bạn</h2>
                        <div className="checkout-items">
                            {items.map(item => (
                                <div key={`${item.id}-${item.variantLabel}`} className="checkout-item">
                                    <div className="checkout-item-img-wrap">
                                        <img src={item.image} alt={item.name} />
                                        <span className="checkout-item-qty">{item.quantity}</span>
                                    </div>
                                    <div className="checkout-item-info">
                                        <span className="checkout-item-name">{item.name}</span>
                                        <span className="checkout-item-variant">{item.variantLabel}</span>
                                    </div>
                                    <span className="checkout-item-price">{formatPrice(item.price * item.quantity)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="checkout-summary-rows">
                            <div className="checkout-summary-row">
                                <span>Tạm tính</span>
                                <span>{formatPrice(totalPrice)}</span>
                            </div>
                            <div className="checkout-summary-row">
                                <span>Vận chuyển</span>
                                <span className={shippingFee === 0 ? 'free-shipping-text' : ''}>
                                    {shippingFee === 0 ? 'Miễn phí' : formatPrice(shippingFee)}
                                </span>
                            </div>
                        </div>
                        <div className="checkout-total">
                            <span>Tổng cộng</span>
                            <span className="checkout-total-price">{formatPrice(grandTotal)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
