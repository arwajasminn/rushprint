import React, { useState } from 'react';
import { Lock, CheckCircle2, MapPin, FileText, Loader2, CreditCard, Smartphone, Building2, ArrowLeft } from 'lucide-react';
import { PrintConfig, PrintShop, Order } from '../types';

interface CheckoutViewProps {
  config: PrintConfig;
  shop: PrintShop;
  onOrderPlaced: (order: Order) => void;
  onCancel: () => void;
}

export default function CheckoutView({ config, shop, onOrderPlaced, onCancel }: CheckoutViewProps) {
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'net'>('upi');
  const [selectedUpi, setSelectedUpi] = useState<string>('gpay');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStep, setProcessStep] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');

  // Computations
  const getPageRate = () => {
    let rate = 2.0;
    if (config.colorMode === 'bw') {
      rate = config.sides === 'double' ? 2.0 : 3.0;
    } else {
      rate = config.sides === 'double' ? 8.0 : 10.0;
    }
    if (config.paperSize === 'A3') rate += 5.0;
    return rate;
  };

  const getBindingRate = () => {
    if (config.binding === 'spiral') return 20;
    if (config.binding === 'lamination') return 30;
    return 0;
  };

  const printingCost = config.copies * config.file.pages * getPageRate();
  const bindingCost = config.copies * getBindingRate();
  const totalAmount = printingCost + bindingCost + 3; // ₹3 flat fee

  // Handle pay trigger
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate multi-step bank gateway authorization
    setProcessStep('Connecting to secure payment gateway...');
    setTimeout(() => {
      setProcessStep('Verifying authorization tokens...');
      setTimeout(() => {
        setProcessStep('Generating secure pickup OTP...');
        setTimeout(() => {
          const otp = Math.floor(1000 + Math.random() * 9000).toString(); // Random 4 digit OTP
          setGeneratedOtp(otp);
          setIsProcessing(false);
          setIsSuccess(true);

          // Create the Order Object
          const newOrder: Order = {
            id: `RP-${Math.floor(100000 + Math.random() * 900000)}`,
            date: new Date().toLocaleDateString('en-IN', {
              day: '2-digit',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit'
            }),
            shop,
            config,
            totalAmount,
            status: 'sending',
            pickupOtp: otp,
            pagesBreakdown: config.file.pages,
            printingCost,
            bindingCost
          };

          // Save to localStorage list
          const existingOrdersRaw = localStorage.getItem('rushprint_orders');
          const existingOrders: Order[] = existingOrdersRaw ? JSON.parse(existingOrdersRaw) : [];
          localStorage.setItem('rushprint_orders', JSON.stringify([newOrder, ...existingOrders]));

          // Hold success screen for 2.2 seconds then bubble up to main
          setTimeout(() => {
            onOrderPlaced(newOrder);
          }, 2200);

        }, 1000);
      }, 1000);
    }, 1000);
  };

  if (isSuccess) {
    return (
      <div id="payment-success-screen" className="flex flex-col items-center justify-center text-center py-12 px-4 bg-white rounded-3xl shadow-lg border border-outline-variant/10 animate-fade-in max-w-md mx-auto">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 text-green-500 animate-bounce">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h2 className="text-2xl font-black text-on-surface tracking-tight">Order Confirmed!</h2>
        <p className="text-sm text-on-surface-variant mt-2 max-w-xs">
          Your document has been securely routed to <strong>{shop.name}</strong>.
        </p>

        {/* Pickup Pin Badge */}
        <div className="bg-surface-container-low border border-outline-variant/30 rounded-2xl p-5 my-6 w-full max-w-xs shadow-sm">
          <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
            Share OTP at Pickup Counter
          </p>
          <p className="text-3xl font-extrabold text-primary tracking-widest mt-2">
            {generatedOtp}
          </p>
          <div className="mt-3 text-[11px] font-semibold text-on-surface-variant flex items-center justify-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-primary" />
            {shop.name} ({shop.distance})
          </div>
        </div>

        <p className="text-[11px] font-semibold text-primary animate-pulse">
          Redirecting to your orders tracker...
        </p>
      </div>
    );
  }

  return (
    <div id="checkout-view" className="space-y-6 pb-20">
      {/* Header section with cancel */}
      <div className="flex items-center gap-3">
        <button 
          id="checkout-cancel-btn"
          onClick={onCancel}
          className="p-1 rounded-full text-on-surface hover:bg-surface-container-high transition-colors active:scale-95"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-bold text-on-surface flex items-center gap-2">
          <Lock className="w-5 h-5 text-green-600" />
          Secure Checkout
        </h2>
      </div>

      {/* Summary of what we are printing */}
      <div id="checkout-summary-card" className="bg-white rounded-xl p-4 border border-outline-variant/20 shadow-sm space-y-3">
        <div className="flex items-center gap-2 pb-3 border-b border-outline-variant/10">
          <MapPin className="w-5 h-5 text-primary" />
          <div>
            <h3 className="text-sm font-bold text-on-surface">{shop.name}</h3>
            <p className="text-[11px] text-on-surface-variant font-medium">
              {shop.distance} • {shop.openText}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <FileText className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <h4 className="text-xs font-bold text-on-surface truncate">{config.file.name}</h4>
            <p className="text-[11px] font-medium text-on-surface-variant mt-0.5 uppercase tracking-wide">
              {config.copies} copy • {config.file.pages} pages • {config.colorMode === 'bw' ? 'B&W' : 'Color'} • {config.sides === 'single' ? 'Single-sided' : 'Double-sided'} • {config.binding}
            </p>
          </div>
        </div>
      </div>

      {/* Price Invoice list */}
      <div id="checkout-invoice-card" className="bg-white rounded-xl p-4 border border-outline-variant/20 shadow-sm space-y-2">
        <h3 className="text-xs font-extrabold text-on-surface-variant tracking-wider uppercase mb-3">
          Detailed Invoice
        </h3>
        <div className="flex justify-between text-xs font-medium text-on-surface-variant">
          <span>Printing Charge ({config.copies} copies × {config.file.pages} pages)</span>
          <span>₹{printingCost}</span>
        </div>
        <div className="flex justify-between text-xs font-medium text-on-surface-variant">
          <span>Binding Charge ({config.binding})</span>
          <span>₹{bindingCost}</span>
        </div>
        <div className="flex justify-between text-xs font-medium text-on-surface-variant">
          <span>Convenience / Secure Gateway Charge</span>
          <span>₹3</span>
        </div>
        <div className="flex justify-between items-center text-sm font-bold text-on-surface pt-2.5 border-t border-dashed border-outline-variant/20">
          <span>Total Amount Payable</span>
          <span className="text-primary text-base">₹{totalAmount}</span>
        </div>
      </div>

      {/* Payment Forms */}
      <form onSubmit={handlePaymentSubmit} className="space-y-4">
        {/* Payment tabs selector */}
        <div className="flex bg-surface-container p-1 rounded-xl border border-outline-variant/10">
          <button
            type="button"
            onClick={() => setPaymentMethod('upi')}
            className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              paymentMethod === 'upi'
                ? 'bg-white text-primary shadow-sm'
                : 'text-on-surface-variant'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            UPI
          </button>
          <button
            type="button"
            onClick={() => setPaymentMethod('card')}
            className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              paymentMethod === 'card'
                ? 'bg-white text-primary shadow-sm'
                : 'text-on-surface-variant'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            Cards
          </button>
          <button
            type="button"
            onClick={() => setPaymentMethod('net')}
            className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              paymentMethod === 'net'
                ? 'bg-white text-primary shadow-sm'
                : 'text-on-surface-variant'
            }`}
          >
            <Building2 className="w-4 h-4" />
            Banking
          </button>
        </div>

        {/* Tab contents */}
        <div className="bg-white rounded-xl p-4 border border-outline-variant/20 shadow-sm min-h-[140px]">
          {paymentMethod === 'upi' && (
            <div className="space-y-4">
              <p className="text-[11px] font-bold text-on-surface-variant tracking-wider uppercase mb-1">
                Select UPI Application
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedUpi('gpay')}
                  className={`py-3.5 px-4 text-xs font-bold rounded-xl border-2 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    selectedUpi === 'gpay'
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-outline-variant/20 text-on-surface-variant'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                  Google Pay
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedUpi('phonepe')}
                  className={`py-3.5 px-4 text-xs font-bold rounded-xl border-2 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    selectedUpi === 'phonepe'
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-outline-variant/20 text-on-surface-variant'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
                  PhonePe
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedUpi('paytm')}
                  className={`py-3.5 px-4 text-xs font-bold rounded-xl border-2 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    selectedUpi === 'paytm'
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-outline-variant/20 text-on-surface-variant'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-500"></span>
                  Paytm / UPI
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedUpi('custom')}
                  className={`py-3.5 px-4 text-xs font-bold rounded-xl border-2 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    selectedUpi === 'custom'
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-outline-variant/20 text-on-surface-variant'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span>
                  Other UPI ID
                </button>
              </div>
            </div>
          )}

          {paymentMethod === 'card' && (
            <div className="space-y-3">
              <p className="text-[11px] font-bold text-on-surface-variant tracking-wider uppercase mb-1">
                Enter Card Details
              </p>
              <div>
                <input
                  id="card-number-input"
                  type="text"
                  required
                  placeholder="Card Number (XXXX XXXX XXXX XXXX)"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
                  className="w-full bg-surface border border-outline-variant/30 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  id="card-expiry-input"
                  type="text"
                  required
                  placeholder="Expiry (MM/YY)"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value.slice(0, 5))}
                  className="w-full bg-surface border border-outline-variant/30 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                />
                <input
                  id="card-cvv-input"
                  type="password"
                  required
                  placeholder="CVV"
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                  className="w-full bg-surface border border-outline-variant/30 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>
          )}

          {paymentMethod === 'net' && (
            <div className="space-y-3">
              <p className="text-[11px] font-bold text-on-surface-variant tracking-wider uppercase mb-1">
                Popular Bank Gateways
              </p>
              <select 
                id="bank-gateway-select"
                defaultValue="sbi"
                className="w-full bg-surface border border-outline-variant/30 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-bold text-on-surface-variant"
              >
                <option value="sbi">State Bank of India</option>
                <option value="hdfc">HDFC Bank</option>
                <option value="icici">ICICI Bank</option>
                <option value="axis">Axis Bank</option>
              </select>
              <p className="text-[10px] text-on-surface-variant font-medium leading-relaxed mt-2">
                You will be redirected to your bank's secure page to authorize this payment after clicking Pay.
              </p>
            </div>
          )}
        </div>

        {/* Secure gateway notice */}
        <p className="text-[11px] font-medium text-center text-on-surface-variant flex items-center justify-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-green-600" />
          PCI-DSS Compliant 256-bit SSL Encrypted Transaction
        </p>

        {/* Action Button */}
        <button
          id="pay-confirm-submit-btn"
          type="submit"
          disabled={isProcessing}
          className="w-full bg-primary hover:bg-primary/95 text-white font-bold py-3.5 rounded-xl text-base shadow-lg hover:shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 select-none"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>{processStep || 'Processing Payment...'}</span>
            </>
          ) : (
            <>
              <Lock className="w-4 h-4" />
              <span>Pay ₹{totalAmount} & Confirm Print</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
