import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, AlertCircle } from 'lucide-react';

const PRODUCT = {
  name: 'আমন ধানের লাল চাল',
  price: 150,
  image: '/src/assets/images/red_rice_product_1798117591170.jpg',
};

interface FormValues {
  name: string;
  address: string;
  phone: string;
}

interface FormErrors {
  name?: string;
  address?: string;
  phone?: string;
}

interface SubmittedOrder extends FormValues {
  orderNumber: string;
  quantity: number;
  total: number;
  paymentMethod: string;
}

function formatPrice(amount: number): string {
  return `৳ ${amount.toFixed(2)}`;
}

export default function OrderFormOne() {
  const [form, setForm] = useState<FormValues>({
    name: '',
    address: '',
    phone: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [quantity, setQuantity] = useState<number>(1);
  const [paymentMethod, setPaymentMethod] = useState<'cod'>('cod');
  const [imageError, setImageError] = useState<boolean>(false);
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);

  const subtotal = PRODUCT.price * quantity;
  const total = subtotal;

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) {
      next.name = 'আপনার নাম লিখুন';
    }
    if (!form.address.trim()) {
      next.address = 'আপনার সম্পূর্ণ ঠিকানা লিখুন';
    }
    const digitsOnly = form.phone.replace(/[^\d]/g, '');
    if (!form.phone.trim()) {
      next.phone = 'আপনার ফোন নাম্বার লিখুন';
    } else if (digitsOnly.length < 10 || digitsOnly.length > 14) {
      next.phone = 'সঠিক মোবাইল নাম্বার লিখুন';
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
      total,
      paymentMethod: 'Cash on delivery',
    });
  };

  const handleNewOrder = () => {
    setSubmittedOrder(null);
    setForm({ name: '', address: '', phone: '' });
    setQuantity(1);
    setErrors({});
  };

  return (
    <div className="w-full flex-1 bg-[#ebebeb] flex items-center justify-center px-3 py-8 sm:px-6 sm:py-12">
      <section
        aria-label="Form 1 Order form"
        className="w-full max-w-[960px] bg-[#ebebeb] border border-[#df8296] rounded-[2px] overflow-hidden"
      >
        <header className="w-full bg-[#037204] px-4 py-3 sm:py-3.5 text-center">
          <h1 className="font-bn text-[20px] sm:text-[26px] font-bold leading-snug text-white tracking-normal">
            অর্ডার করতে নিচের ফর্মটি পূরণ করুন
          </h1>
        </header>

        {submittedOrder ? (
          <div className="p-6 sm:p-10">
            <div className="max-w-[540px] mx-auto bg-white border border-[#d6d6d6] rounded-[3px] p-6 sm:p-8 text-center">
              <CheckCircle2 className="w-11 h-11 text-[#037204] mx-auto mb-3" aria-hidden="true" />
              <h2 className="font-bn text-[22px] font-bold text-[#1f1f1f]">
                আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে
              </h2>
              <p className="text-[14px] text-[#555555] mt-1.5 font-bn">
                অর্ডার নাম্বার{' '}
                <span className="font-sans font-semibold text-[#1f1f1f] tabular-nums">
                  #{submittedOrder.orderNumber}
                </span>
              </p>

              <dl className="mt-6 border-t border-b border-dashed border-[#d4d4d4] py-4 space-y-2.5 text-left text-[14px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#555555] font-bn">নাম</dt>
                  <dd className="text-[#1f1f1f] font-medium text-right">{submittedOrder.name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#555555] font-bn">ঠিকানা</dt>
                  <dd className="text-[#1f1f1f] font-medium text-right">{submittedOrder.address}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#555555] font-bn">ফোন</dt>
                  <dd className="text-[#1f1f1f] font-medium tabular-nums text-right">
                    {submittedOrder.phone}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#555555] font-bn">পণ্য</dt>
                  <dd className="text-[#1f1f1f] font-medium font-bn text-right">
                    {PRODUCT.name}{' '}
                    <span className="font-sans tabular-nums">× {submittedOrder.quantity}</span>
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#555555]">Payment method</dt>
                  <dd className="text-[#1f1f1f] font-medium text-right">
                    {submittedOrder.paymentMethod}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 pt-2 border-t border-dashed border-[#e0e0e0]">
                  <dt className="text-[#1f1f1f] font-semibold">Total</dt>
                  <dd className="text-[#037204] font-bold tabular-nums text-[15px]">
                    {formatPrice(submittedOrder.total)}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-[13px] text-[#555555] font-bn">
                খুব শীঘ্রই আমাদের প্রতিনিধি আপনার সাথে যোগাযোগ করবেন।
              </p>

              <button
                type="button"
                onClick={handleNewOrder}
                className="mt-6 w-full sm:w-auto px-7 py-2.5 min-h-[44px] bg-[#037204] hover:bg-[#025c03] text-white text-[15px] font-semibold font-bn rounded-[3px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#037204] cursor-pointer whitespace-nowrap"
              >
                নতুন অর্ডার করুন
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-8 md:px-9 md:py-8">
            <div className="grid grid-cols-1 md:grid-cols-[1.08fr_0.92fr] gap-8 md:gap-12 items-start">
              <div>
                <h2 className="text-[17px] font-semibold text-[#222222] mb-5">Billing details</h2>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="f1-billing-name"
                      className="block font-bn text-[14px] font-medium text-[#2c2c2c] mb-1.5"
                    >
                      আপনার নাম <span className="text-[#d63638]" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="f1-billing-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'f1-billing-name-error' : undefined}
                      className={`w-full h-[42px] min-h-[42px] bg-white border rounded-[3px] px-3 text-[15px] text-[#222222] placeholder:text-[#8c8c8c] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#037204]/30 focus-visible:border-[#037204] ${
                        errors.name ? 'border-[#d63638]' : 'border-[#cfcfcf]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="f1-billing-name-error"
                        className="mt-1 flex items-center gap-1 text-[12px] text-[#c02a2c] font-bn"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="f1-billing-address"
                      className="block font-bn text-[14px] font-medium text-[#2c2c2c] mb-1.5"
                    >
                      আপনার সম্পূর্ণ ঠিকানা <span className="text-[#d63638]" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="f1-billing-address"
                      name="address"
                      type="text"
                      required
                      autoComplete="street-address"
                      placeholder="House number and street name"
                      value={form.address}
                      onChange={(e) => handleFieldChange('address', e.target.value)}
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={errors.address ? 'f1-billing-address-error' : undefined}
                      className={`w-full h-[42px] min-h-[42px] bg-white border rounded-[3px] px-3 text-[14px] text-[#222222] placeholder:text-[#767676] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#037204]/30 focus-visible:border-[#037204] ${
                        errors.address ? 'border-[#d63638]' : 'border-[#cfcfcf]'
                      }`}
                    />
                    {errors.address && (
                      <p
                        id="f1-billing-address-error"
                        className="mt-1 flex items-center gap-1 text-[12px] text-[#c02a2c] font-bn"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.address}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="f1-billing-phone"
                      className="block font-bn text-[14px] font-medium text-[#2c2c2c] mb-1.5"
                    >
                      আপনার ফোন নাম্বার <span className="text-[#d63638]" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="f1-billing-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'f1-billing-phone-error' : undefined}
                      className={`w-full h-[42px] min-h-[42px] bg-white border rounded-[3px] px-3 text-[15px] text-[#222222] tabular-nums placeholder:text-[#8c8c8c] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#037204]/30 focus-visible:border-[#037204] ${
                        errors.phone ? 'border-[#d63638]' : 'border-[#cfcfcf]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="f1-billing-phone-error"
                        className="mt-1 flex items-center gap-1 text-[12px] text-[#c02a2c] font-bn"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-[17px] font-semibold text-[#222222] mb-5">Your order</h2>

                <div className="w-full text-[14px]">
                  <div className="flex items-center justify-between border-b border-dashed border-[#cfcfcf] pb-2.5 text-[13px] font-semibold text-[#2c2c2c]">
                    <span>Product</span>
                    <span>Subtotal</span>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-b border-dashed border-[#cfcfcf] py-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-[52px] h-[52px] shrink-0 bg-white border border-[#dcdcdc] rounded-[2px] p-0.5 overflow-hidden">
                        {!imageError ? (
                          <img
                            src={PRODUCT.image}
                            alt="আমন ধানের লাল চাল"
                            referrerPolicy="no-referrer"
                            onError={() => setImageError(true)}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-[#e4d5cc] flex items-center justify-center text-[10px] font-bn text-[#5c311f] text-center leading-tight">
                            লাল চাল
                          </div>
                        )}
                      </div>
                      <span className="font-bn text-[14px] font-medium text-[#333333] leading-snug">
                        {PRODUCT.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#2c2c2c] tabular-nums"
                        aria-label="Quantity"
                      >
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          disabled={quantity <= 1}
                          className="w-5 h-5 inline-flex items-center justify-center rounded-[2px] text-[#555555] hover:bg-[#dcdcdc] hover:text-[#111111] disabled:opacity-35 disabled:hover:bg-transparent transition-colors focus-visible:outline-2 focus-visible:outline-[#037204] cursor-pointer disabled:cursor-default"
                        >
                          <Minus className="w-3 h-3" aria-hidden="true" />
                        </button>
                        <span className="min-w-[24px] text-center select-none">× {quantity}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                          className="w-5 h-5 inline-flex items-center justify-center rounded-[2px] text-[#555555] hover:bg-[#dcdcdc] hover:text-[#111111] transition-colors focus-visible:outline-2 focus-visible:outline-[#037204] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="text-[14px] text-[#333333] tabular-nums whitespace-nowrap">
                        {formatPrice(subtotal)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-b border-dashed border-[#cfcfcf] py-3 text-[14px]">
                    <span className="font-medium text-[#333333]">Subtotal</span>
                    <span className="text-[#333333] tabular-nums whitespace-nowrap">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-3.5 text-[15px]">
                    <span className="font-semibold text-[#1f1f1f]">Total</span>
                    <span className="font-bold text-[#1f1f1f] tabular-nums whitespace-nowrap">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>

                <div className="mt-2 bg-[#f5f5f5] rounded-[3px] p-4">
                  <label className="flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="f1_payment_method"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="w-3.5 h-3.5 accent-[#111111] cursor-pointer"
                    />
                    <span className="text-[14px] font-medium text-[#222222]">
                      Cash on delivery
                    </span>
                  </label>

                  <div className="relative mt-3 bg-[#e8e8e8] rounded-[2px] px-3.5 py-2.5 text-[13px] text-[#555555]">
                    <span
                      aria-hidden="true"
                      className="absolute -top-1.5 left-4 w-3 h-3 bg-[#e8e8e8] rotate-45"
                    />
                    <p className="relative">Pay with cash upon delivery.</p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-4 w-full min-h-[46px] bg-[#037204] hover:bg-[#025c03] active:scale-[0.99] text-white font-bn text-[16px] font-bold px-5 py-3 rounded-[3px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#037204] cursor-pointer whitespace-nowrap"
                >
                  অর্ডার কনফার্ম করুন{' '}
                  <span className="font-sans tabular-nums">{formatPrice(total)}</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
