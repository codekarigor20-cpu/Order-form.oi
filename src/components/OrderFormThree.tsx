import React, { useState } from 'react';
import { CheckCircle2, Lock, Minus, Plus, AlertCircle } from 'lucide-react';

const PRODUCT = {
  name: 'সজনে পাতার গুড়া',
  price: 500,
  image: '/src/assets/images/moringa_powder_product_1798418908026.jpg',
};

type ShippingId = 'inside_dhaka' | 'outside_dhaka';
type PaymentId = 'cod' | 'bkash' | 'rocket' | 'nagad';

const SHIPPING_OPTIONS: Array<{
  id: ShippingId;
  label: string;
  cost: number;
}> = [
  { id: 'inside_dhaka', label: 'ঢাকার ভিতরে', cost: 70 },
  { id: 'outside_dhaka', label: 'ঢাকার বাহিরে', cost: 130 },
];

const PAYMENT_OPTIONS: Array<{
  id: PaymentId;
  label: string;
  accountHint?: string;
}> = [
  { id: 'cod', label: 'Cash on delivery' },
  { id: 'bkash', label: 'bKash', accountHint: 'Send Money to 01700-000000 (Personal)' },
  { id: 'rocket', label: 'Rocket', accountHint: 'Send Money to 01700-000000-0 (Personal)' },
  { id: 'nagad', label: 'Nagad', accountHint: 'Send Money to 01700-000000 (Personal)' },
];

interface FormValues {
  name: string;
  address: string;
  phone: string;
  senderNumber: string;
  trxId: string;
}

interface FormErrors {
  name?: string;
  address?: string;
  phone?: string;
  senderNumber?: string;
  trxId?: string;
}

interface SubmittedOrder {
  orderNumber: string;
  name: string;
  address: string;
  phone: string;
  quantity: number;
  shippingLabel: string;
  shippingCost: number;
  paymentLabel: string;
  senderNumber?: string;
  trxId?: string;
  total: number;
}

function formatPrice(amount: number): string {
  return `৳ ${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function PaymentBadge({ id }: { id: PaymentId }) {
  if (id === 'bkash') {
    return (
      <span className="inline-flex items-center gap-1 select-none" aria-hidden="true">
        <svg width="20" height="16" viewBox="0 0 24 20" fill="none">
          <path d="M12.6 10.1L16.8 2.2L19.4 7.8L12.6 10.1Z" fill="#E2136E" />
          <path d="M12.6 10.1L4.6 3.2L11.8 1.5L12.6 10.1Z" fill="#D11164" />
          <path d="M12.6 10.1L18.4 13.4L9.2 15.8L12.6 10.1Z" fill="#E2136E" />
          <path d="M19.4 7.8L22.5 8.5L19.9 10.2L19.4 7.8Z" fill="#C40D5C" />
          <path d="M9.2 15.8L6.5 18.6L11.1 16.5L9.2 15.8Z" fill="#B50D54" />
        </svg>
      </span>
    );
  }
  if (id === 'rocket') {
    return (
      <span
        className="inline-flex items-center justify-center w-[28px] h-[16px] rounded-[2px] bg-[#8C3494] text-white text-[8px] font-bold tracking-tight select-none"
        aria-hidden="true"
      >
        RKT
      </span>
    );
  }
  if (id === 'nagad') {
    return (
      <span className="inline-flex items-center gap-1 select-none" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="8.5" stroke="#F15A24" strokeWidth="2" />
          <path d="M10 4.5C12.2 6.8 12.2 10.2 10 12.5C7.8 10.2 7.8 6.8 10 4.5Z" fill="#F15A24" />
          <circle cx="10" cy="14" r="1.4" fill="#F15A24" />
        </svg>
        <span className="text-[11px] font-semibold text-[#F15A24]">নগদ</span>
      </span>
    );
  }
  return null;
}

export default function OrderFormThree() {
  const [form, setForm] = useState<FormValues>({
    name: '',
    address: '',
    phone: '',
    senderNumber: '',
    trxId: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [quantity, setQuantity] = useState<number>(1);
  const [shippingId, setShippingId] = useState<ShippingId>('inside_dhaka');
  const [paymentId, setPaymentId] = useState<PaymentId>('cod');
  const [showPrivacyNote, setShowPrivacyNote] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);

  const selectedShipping =
    SHIPPING_OPTIONS.find((opt) => opt.id === shippingId) ?? SHIPPING_OPTIONS[0];
  const selectedPayment =
    PAYMENT_OPTIONS.find((opt) => opt.id === paymentId) ?? PAYMENT_OPTIONS[0];
  const subtotal = PRODUCT.price * quantity;
  const total = subtotal + selectedShipping.cost;

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handlePaymentChange = (id: PaymentId) => {
    setPaymentId(id);
    if (id === 'cod') {
      setErrors((prev) => ({ ...prev, senderNumber: undefined, trxId: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) {
      next.name = 'Please enter your name';
    }
    if (!form.address.trim()) {
      next.address = 'Please enter your street address';
    }
    const phoneDigits = form.phone.replace(/[^\d]/g, '');
    if (!form.phone.trim()) {
      next.phone = 'Please enter your phone number';
    } else if (phoneDigits.length < 10 || phoneDigits.length > 14) {
      next.phone = 'Please enter a valid mobile number';
    }
    if (paymentId !== 'cod') {
      const senderDigits = form.senderNumber.replace(/[^\d]/g, '');
      if (!form.senderNumber.trim() || senderDigits.length < 10) {
        next.senderNumber = `Enter your ${selectedPayment.label} number`;
      }
      if (!form.trxId.trim()) {
        next.trxId = 'Enter the transaction ID';
      }
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const orderNum = String(Math.floor(1000 + Math.random() * 9000));
    setSubmittedOrder({
      orderNumber: orderNum,
      name: form.name.trim(),
      address: form.address.trim(),
      phone: form.phone.trim(),
      quantity,
      shippingLabel: selectedShipping.label,
      shippingCost: selectedShipping.cost,
      paymentLabel: selectedPayment.label,
      senderNumber: paymentId !== 'cod' ? form.senderNumber.trim() : undefined,
      trxId: paymentId !== 'cod' ? form.trxId.trim() : undefined,
      total,
    });
  };

  const handleNewOrder = () => {
    setSubmittedOrder(null);
    setForm({ name: '', address: '', phone: '', senderNumber: '', trxId: '' });
    setQuantity(1);
    setShippingId('inside_dhaka');
    setPaymentId('cod');
    setErrors({});
  };

  return (
    <div className="w-full flex-1 bg-[#f4f7fc] flex items-start justify-center px-3 py-8 sm:px-8 sm:py-12">
      <section
        aria-label="Form 3 Order form"
        className="w-full max-w-[1060px] bg-white border border-[#7d838a] rounded-[2px] overflow-hidden"
      >
        {submittedOrder ? (
          <div className="p-6 sm:p-12">
            <div className="max-w-[540px] mx-auto border border-[#e5e7eb] rounded-[6px] p-6 sm:p-8 text-center">
              <CheckCircle2 className="w-11 h-11 text-[#5161db] mx-auto mb-3" aria-hidden="true" />
              <h2 className="font-bn text-[22px] font-bold text-[#111827]">
                আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে
              </h2>
              <p className="text-[14px] text-[#525866] mt-1.5">
                Order number{' '}
                <span className="font-semibold text-[#111827] tabular-nums">
                  #{submittedOrder.orderNumber}
                </span>
              </p>

              <dl className="mt-6 border-t border-b border-[#eceef1] py-4 space-y-2.5 text-left text-[13.5px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Name</dt>
                  <dd className="text-[#111827] font-medium text-right">{submittedOrder.name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Address</dt>
                  <dd className="text-[#111827] font-medium text-right">
                    {submittedOrder.address}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Phone</dt>
                  <dd className="text-[#111827] font-medium tabular-nums text-right">
                    {submittedOrder.phone}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Product</dt>
                  <dd className="text-[#111827] font-medium font-bn text-right">
                    {PRODUCT.name}{' '}
                    <span className="font-sans tabular-nums">× {submittedOrder.quantity}</span>
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Shipping</dt>
                  <dd className="text-[#111827] font-medium text-right font-bn">
                    {submittedOrder.shippingLabel}{' '}
                    <span className="font-sans tabular-nums">
                      ({formatPrice(submittedOrder.shippingCost)})
                    </span>
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Payment</dt>
                  <dd className="text-[#111827] font-medium text-right">
                    {submittedOrder.paymentLabel}
                  </dd>
                </div>
                {submittedOrder.trxId && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#525866]">TrxID</dt>
                    <dd className="text-[#111827] font-medium tabular-nums text-right">
                      {submittedOrder.trxId}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-4 pt-2.5 border-t border-[#eceef1]">
                  <dt className="text-[#111827] font-semibold">Total</dt>
                  <dd className="text-[#5161db] font-bold tabular-nums text-[15px]">
                    {formatPrice(submittedOrder.total)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleNewOrder}
                className="mt-6 w-full sm:w-auto px-7 py-2.5 min-h-[44px] bg-[#5161db] hover:bg-[#4352c4] text-white text-[14px] font-semibold rounded-[4px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5161db] cursor-pointer whitespace-nowrap"
              >
                Place Another Order
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-9 lg:px-12 lg:py-10">
            <div className="grid grid-cols-1 sm:grid-cols-[1.28fr_0.72fr] gap-8 sm:gap-9 lg:gap-12 items-start">
              {/* LEFT COLUMN on desktop, below Your order on mobile */}
              <div className="min-w-0 order-2 sm:order-1">
                <h2 className="text-[15px] font-semibold text-[#111827] mb-3.5">
                  Customer information
                </h2>

                {/* Billing details */}
                <div>
                  <h3 className="text-[13.5px] font-semibold text-[#1f2937] mb-2.5">
                    Billing details
                  </h3>

                  <div className="space-y-3">
                    <div>
                      <label htmlFor="f3-name" className="sr-only">
                        Your name
                      </label>
                      <input
                        id="f3-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your name *"
                        value={form.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full h-[42px] px-3.5 border rounded-[3px] bg-white text-[13px] text-[#111827] placeholder:text-[#7c8490] transition-colors focus:outline-none focus-visible:border-[#5161db] focus-visible:ring-2 focus-visible:ring-[#5161db]/15 ${
                          errors.name ? 'border-[#dc2626]' : 'border-[#e5e7eb]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1 text-[11.5px] text-[#dc2626]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="f3-address" className="sr-only">
                        House number and street name
                      </label>
                      <input
                        id="f3-address"
                        name="address"
                        type="text"
                        required
                        autoComplete="street-address"
                        placeholder="House number and street name *"
                        value={form.address}
                        onChange={(e) => handleFieldChange('address', e.target.value)}
                        aria-invalid={Boolean(errors.address)}
                        className={`w-full h-[42px] px-3.5 border rounded-[3px] bg-white text-[13px] text-[#111827] placeholder:text-[#7c8490] transition-colors focus:outline-none focus-visible:border-[#5161db] focus-visible:ring-2 focus-visible:ring-[#5161db]/15 ${
                          errors.address ? 'border-[#dc2626]' : 'border-[#e5e7eb]'
                        }`}
                      />
                      {errors.address && (
                        <p className="mt-1 flex items-center gap-1 text-[11.5px] text-[#dc2626]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.address}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="f3-phone" className="sr-only">
                        Phone
                      </label>
                      <input
                        id="f3-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        required
                        autoComplete="tel"
                        placeholder="Phone *"
                        value={form.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full h-[42px] px-3.5 border rounded-[3px] bg-white text-[13px] text-[#111827] tabular-nums placeholder:text-[#7c8490] transition-colors focus:outline-none focus-visible:border-[#5161db] focus-visible:ring-2 focus-visible:ring-[#5161db]/15 ${
                          errors.phone ? 'border-[#dc2626]' : 'border-[#e5e7eb]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 flex items-center gap-1 text-[11.5px] text-[#dc2626]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Shipping */}
                <div className="mt-6">
                  <h3 className="text-[13.5px] font-semibold text-[#1f2937] mb-2.5">Shipping</h3>
                  <div className="border border-[#e5e7eb] rounded-[3px] divide-y divide-[#eef0f3] bg-white overflow-hidden">
                    {SHIPPING_OPTIONS.map((option) => {
                      const isSelected = shippingId === option.id;
                      return (
                        <label
                          key={option.id}
                          className={`flex items-center justify-between gap-4 px-4 py-3 min-h-[44px] cursor-pointer transition-colors select-none ${
                            isSelected ? 'bg-[#f8f9fd]' : 'hover:bg-[#fafafa]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 text-[13px] text-[#374151]">
                            <input
                              type="radio"
                              name="f3_shipping"
                              value={option.id}
                              checked={isSelected}
                              onChange={() => setShippingId(option.id)}
                              className="w-3.5 h-3.5 accent-[#5161db] cursor-pointer"
                            />
                            <span
                              className={`font-bn ${isSelected ? 'font-medium text-[#111827]' : ''}`}
                            >
                              {option.label}
                            </span>
                          </span>
                          <span className="text-[12.5px] font-medium text-[#1f2937] tabular-nums whitespace-nowrap">
                            {formatPrice(option.cost)}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Payment */}
                <div className="mt-6">
                  <h3 className="text-[13.5px] font-semibold text-[#1f2937] mb-2.5">Payment</h3>
                  <div className="border border-[#e5e7eb] rounded-[4px] divide-y divide-[#eaedf0] bg-white overflow-hidden">
                    {PAYMENT_OPTIONS.map((option) => {
                      const isSelected = paymentId === option.id;
                      return (
                        <div key={option.id}>
                          <label
                            className={`flex items-center gap-2.5 px-4 py-3 min-h-[44px] cursor-pointer transition-colors select-none ${
                              isSelected ? 'bg-[#f5f6fa]' : 'hover:bg-[#fafafa]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="f3_payment"
                              value={option.id}
                              checked={isSelected}
                              onChange={() => handlePaymentChange(option.id)}
                              className="w-3.5 h-3.5 accent-[#5161db] cursor-pointer shrink-0"
                            />
                            <span className="inline-flex items-center gap-2 text-[13px] text-[#1f2937]">
                              <span className={isSelected ? 'font-medium' : ''}>{option.label}</span>
                              <PaymentBadge id={option.id} />
                            </span>
                          </label>

                          {isSelected && option.id === 'cod' && (
                            <div className="bg-[#f9fafb] border-t border-[#eaedf0] px-4 py-3 text-[12px] text-[#525866]">
                              Pay with cash upon delivery.
                            </div>
                          )}

                          {isSelected && option.id !== 'cod' && (
                            <div className="bg-[#f9fafb] border-t border-[#eaedf0] px-4 py-3 space-y-2.5">
                              <p className="text-[12px] text-[#4b5563]">{option.accountHint}</p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div>
                                  <input
                                    type="tel"
                                    inputMode="tel"
                                    placeholder={`${option.label} Sender Number *`}
                                    value={form.senderNumber}
                                    onChange={(e) =>
                                      handleFieldChange('senderNumber', e.target.value)
                                    }
                                    className={`w-full h-[38px] px-3 border rounded-[3px] bg-white text-[12.5px] text-[#111827] tabular-nums placeholder:text-[#8c94a0] focus:outline-none focus-visible:border-[#5161db] ${
                                      errors.senderNumber ? 'border-[#dc2626]' : 'border-[#d8dce2]'
                                    }`}
                                  />
                                  {errors.senderNumber && (
                                    <p className="mt-1 text-[11px] text-[#dc2626]">
                                      {errors.senderNumber}
                                    </p>
                                  )}
                                </div>
                                <div>
                                  <input
                                    type="text"
                                    placeholder="Transaction ID (TrxID) *"
                                    value={form.trxId}
                                    onChange={(e) => handleFieldChange('trxId', e.target.value)}
                                    className={`w-full h-[38px] px-3 border rounded-[3px] bg-white text-[12.5px] text-[#111827] placeholder:text-[#8c94a0] focus:outline-none focus-visible:border-[#5161db] ${
                                      errors.trxId ? 'border-[#dc2626]' : 'border-[#d8dce2]'
                                    }`}
                                  />
                                  {errors.trxId && (
                                    <p className="mt-1 text-[11px] text-[#dc2626]">
                                      {errors.trxId}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Privacy policy text */}
                  <p className="mt-3 text-[11px] leading-relaxed text-[#6b7280]">
                    Your personal data will be used to process your order, support your experience
                    throughout this website, and for other purposes described in our{' '}
                    <button
                      type="button"
                      onClick={() => setShowPrivacyNote((prev) => !prev)}
                      className="text-[#5161db] hover:underline font-medium cursor-pointer"
                    >
                      privacy policy
                    </button>
                    .
                  </p>
                  {showPrivacyNote && (
                    <p className="mt-1.5 text-[11px] text-[#4b5563] bg-[#f4f7fc] border border-[#e2e8f0] rounded-[3px] px-3 py-2">
                      Your contact and delivery information is used strictly to fulfill and confirm
                      this order.
                    </p>
                  )}

                  {/* Place Order blue CTA button */}
                  <button
                    type="submit"
                    className="mt-3.5 w-full min-h-[46px] bg-[#5161db] hover:bg-[#4352c4] active:scale-[0.99] text-white text-[14px] font-semibold px-5 py-3 rounded-[4px] inline-flex items-center justify-center gap-2 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5161db] cursor-pointer whitespace-nowrap"
                  >
                    <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      Place Order{' '}
                      <span className="tabular-nums">{formatPrice(total)}</span>
                    </span>
                  </button>
                </div>
              </div>

              {/* RIGHT COLUMN on desktop, at the very top on mobile */}
              <div className="min-w-0 order-1 sm:order-2">
                <h2 className="text-[13.5px] font-semibold text-[#1f2937] mb-2.5">Your order</h2>

                <div className="border border-[#e5e7eb] rounded-[4px] bg-white overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-[#eaedf0] text-[12.5px] font-medium text-[#4b5563]">
                    <span>Product</span>
                    <span>Subtotal</span>
                  </div>

                  <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-b border-[#eaedf0]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-[46px] h-[46px] shrink-0 rounded-[3px] border border-[#e5e7eb] overflow-hidden bg-[#f3f4f6]">
                        {!imageError ? (
                          <img
                            src={PRODUCT.image}
                            alt="সজনে পাতার গুড়া"
                            referrerPolicy="no-referrer"
                            onError={() => setImageError(true)}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-[#e4eee0] flex items-center justify-center text-[10px] font-bn text-[#2f5d24] text-center leading-tight">
                            সজনে গুড়া
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bn text-[13px] font-medium text-[#1f2937] leading-snug truncate">
                          {PRODUCT.name}
                        </div>
                        <div className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-[#6b7280] tabular-nums">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                            disabled={quantity <= 1}
                            className="w-4 h-4 inline-flex items-center justify-center rounded-[2px] border border-[#e5e7eb] text-[#4b5563] hover:bg-[#f3f4f6] disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-default"
                          >
                            <Minus className="w-2.5 h-2.5" aria-hidden="true" />
                          </button>
                          <span>× {quantity}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                            className="w-4 h-4 inline-flex items-center justify-center rounded-[2px] border border-[#e5e7eb] text-[#4b5563] hover:bg-[#f3f4f6] transition-colors cursor-pointer"
                          >
                            <Plus className="w-2.5 h-2.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <span className="text-[12.5px] text-[#374151] tabular-nums whitespace-nowrap shrink-0">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between px-4 py-3 border-b border-[#eaedf0] text-[12.5px]">
                    <span className="text-[#4b5563]">Subtotal</span>
                    <span className="text-[#374151] tabular-nums whitespace-nowrap">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3 px-4 py-3 border-b border-[#eaedf0] text-[12.5px]">
                    <span className="text-[#4b5563]">Shipping</span>
                    <div className="text-right">
                      <div className="font-bn text-[#4b5563] leading-snug">
                        {selectedShipping.label}
                      </div>
                      <div className="text-[#374151] font-medium tabular-nums">
                        {formatPrice(selectedShipping.cost)}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-4 py-3.5 text-[14px]">
                    <span className="font-semibold text-[#111827]">Total</span>
                    <span className="font-bold text-[#111827] tabular-nums whitespace-nowrap">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
