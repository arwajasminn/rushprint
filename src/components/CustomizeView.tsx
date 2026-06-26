import { Minus, Plus, BookOpen, Layers, Ban, CheckCircle2, ArrowRight } from 'lucide-react';
import { PrintFile, PrintConfig } from '../types';

interface CustomizeViewProps {
  file: PrintFile;
  config: PrintConfig;
  setConfig: (config: PrintConfig) => void;
  onContinueToPayment: () => void;
}

export default function CustomizeView({ file, config, setConfig, onContinueToPayment }: CustomizeViewProps) {
  
  // Rate computations
  const getPageRate = () => {
    let rate = 2.0; // Default: B&W Double-sided is ₹2.0
    if (config.colorMode === 'bw') {
      rate = config.sides === 'double' ? 2.0 : 3.0;
    } else {
      // Color mode rates
      rate = config.sides === 'double' ? 8.0 : 10.0;
    }

    if (config.paperSize === 'A3') {
      rate += 5.0; // Add ₹5 per page for A3 paper
    }

    return rate;
  };

  const getBindingRate = () => {
    if (config.binding === 'spiral') return 20;
    if (config.binding === 'lamination') return 30;
    return 0;
  };

  const pageRate = getPageRate();
  const printingCost = config.copies * file.pages * pageRate;
  const bindingCost = config.copies * getBindingRate();
  const totalAmount = printingCost + bindingCost + 3; // flat ₹3 service charge/tax

  const handleCopiesChange = (val: number) => {
    const newCopies = Math.max(1, config.copies + val);
    setConfig({ ...config, copies: newCopies });
  };

  const handleColorModeChange = (mode: 'bw' | 'color') => {
    setConfig({ ...config, colorMode: mode });
  };

  const handleSidesChange = (sides: 'single' | 'double') => {
    setConfig({ ...config, sides: sides });
  };

  const handleBindingChange = (binding: 'spiral' | 'lamination' | 'none') => {
    setConfig({ ...config, binding: binding });
  };

  const handlePaperSizeChange = (size: 'A4' | 'A3') => {
    setConfig({ ...config, paperSize: size });
  };

  return (
    <div id="customize-view" className="space-y-6 pb-48">
      {/* Document Preview Card */}
      <section id="doc-preview-card" className="relative group">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-outline-variant/30 flex flex-col items-center">
          <div className="w-full aspect-[3/4] bg-surface-container-low rounded-xl overflow-hidden relative border border-outline-variant/20 mb-4 shadow-inner">
            <img 
              className="w-full h-full object-cover opacity-90 transition-transform duration-300 hover:scale-[1.02]" 
              src={file.previewUrl} 
              alt={file.name} 
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-3 right-3 bg-primary/95 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
              {file.pages} Pages
            </div>
          </div>
          <div className="w-full">
            <h2 className="text-base font-bold text-on-surface truncate" title={file.name}>
              {file.name}
            </h2>
            <p className="text-xs font-semibold text-on-surface-variant mt-0.5">
              {file.size} • PDF Document
            </p>
          </div>
        </div>
      </section>

      {/* Copies Stepper */}
      <div id="copies-stepper-container" className="flex items-center justify-between bg-white p-4 rounded-xl border border-outline-variant/20 shadow-sm">
        <div>
          <h3 className="text-sm font-bold text-on-surface">Number of Copies</h3>
          <p className="text-[11px] font-semibold text-on-surface-variant mt-0.5">
            Total prints: <span id="total-prints-text" className="text-primary font-bold">{config.copies * file.pages}</span>
          </p>
        </div>
        <div className="flex items-center bg-surface-container rounded-full p-1 border border-outline-variant/10">
          <button 
            id="decrement-copies-btn"
            onClick={() => handleCopiesChange(-1)}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-primary shadow-sm hover:bg-surface-container-low active:scale-90 transition-all cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span id="copies-counter-display" className="px-4 font-bold text-sm text-on-surface min-w-[24px] text-center">
            {config.copies}
          </span>
          <button 
            id="increment-copies-btn"
            onClick={() => handleCopiesChange(1)}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-primary text-white shadow-sm hover:bg-primary/90 active:scale-90 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Config Toggle Switches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Color Mode */}
        <div className="bg-white p-4 rounded-xl border border-outline-variant/20 shadow-sm">
          <label className="text-xs font-extrabold text-on-surface-variant mb-2.5 block tracking-wider uppercase">
            Color Mode
          </label>
          <div className="flex bg-surface-container p-1 rounded-lg">
            <button 
              id="color-mode-bw-btn"
              onClick={() => handleColorModeChange('bw')}
              className={`flex-1 py-2 text-xs font-bold rounded-md transition-all cursor-pointer ${
                config.colorMode === 'bw' 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Black & White
            </button>
            <button 
              id="color-mode-color-btn"
              onClick={() => handleColorModeChange('color')}
              className={`flex-1 py-2 text-xs font-bold rounded-md transition-all cursor-pointer ${
                config.colorMode === 'color' 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Color
            </button>
          </div>
        </div>

        {/* Sides Configuration */}
        <div className="bg-white p-4 rounded-xl border border-outline-variant/20 shadow-sm">
          <label className="text-xs font-extrabold text-on-surface-variant mb-2.5 block tracking-wider uppercase">
            Sides
          </label>
          <div className="flex bg-surface-container p-1 rounded-lg">
            <button 
              id="sides-single-btn"
              onClick={() => handleSidesChange('single')}
              className={`flex-1 py-2 text-xs font-bold rounded-md transition-all cursor-pointer ${
                config.sides === 'single' 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Single-sided
            </button>
            <button 
              id="sides-double-btn"
              onClick={() => handleSidesChange('double')}
              className={`flex-1 py-2 text-xs font-bold rounded-md transition-all cursor-pointer ${
                config.sides === 'double' 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Double-sided
            </button>
          </div>
        </div>
      </div>

      {/* Binding Selections */}
      <div className="bg-white p-4 rounded-xl border border-outline-variant/20 shadow-sm">
        <label className="text-xs font-extrabold text-on-surface-variant mb-2.5 block tracking-wider uppercase">
          Binding Options
        </label>
        <div className="grid grid-cols-3 gap-2">
          {/* Spiral binding */}
          <button 
            id="binding-spiral-btn"
            onClick={() => handleBindingChange('spiral')}
            className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all cursor-pointer ${
              config.binding === 'spiral' 
                ? 'border-primary bg-primary/5 text-primary' 
                : 'border-outline-variant/20 hover:border-primary/30 text-on-surface-variant'
            }`}
          >
            <BookOpen className="w-5 h-5 mb-1.5" />
            <span className="text-xs font-bold">Spiral</span>
            <span className="text-[10px] font-medium opacity-80 mt-0.5">₹20</span>
          </button>

          {/* Lamination binding */}
          <button 
            id="binding-lamination-btn"
            onClick={() => handleBindingChange('lamination')}
            className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all cursor-pointer ${
              config.binding === 'lamination' 
                ? 'border-primary bg-primary/5 text-primary' 
                : 'border-outline-variant/20 hover:border-primary/30 text-on-surface-variant'
            }`}
          >
            <Layers className="w-5 h-5 mb-1.5" />
            <span className="text-xs font-bold">Lamination</span>
            <span className="text-[10px] font-medium opacity-80 mt-0.5">₹30</span>
          </button>

          {/* None */}
          <button 
            id="binding-none-btn"
            onClick={() => handleBindingChange('none')}
            className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all cursor-pointer ${
              config.binding === 'none' 
                ? 'border-primary bg-primary/5 text-primary' 
                : 'border-outline-variant/20 hover:border-primary/30 text-on-surface-variant'
            }`}
          >
            <Ban className="w-5 h-5 mb-1.5" />
            <span className="text-xs font-bold">None</span>
            <span className="text-[10px] font-medium opacity-80 mt-0.5">₹0</span>
          </button>
        </div>
      </div>

      {/* Paper Size Radio options */}
      <div className="bg-white p-4 rounded-xl border border-outline-variant/20 shadow-sm">
        <label className="text-xs font-extrabold text-on-surface-variant mb-2.5 block tracking-wider uppercase">
          Paper Size
        </label>
        <div className="flex gap-4">
          <label className="flex-1 relative cursor-pointer">
            <input 
              id="paper-size-a4-radio"
              type="radio" 
              name="papersize" 
              checked={config.paperSize === 'A4'}
              onChange={() => handlePaperSizeChange('A4')}
              className="peer sr-only" 
            />
            <div className="p-4 rounded-xl border border-outline-variant/30 peer-checked:border-primary peer-checked:bg-primary/5 transition-all flex justify-between items-center hover:border-primary/30 select-none">
              <span className="text-sm font-bold text-on-surface">A4 Paper (Standard)</span>
              <CheckCircle2 className="w-5 h-5 text-primary opacity-0 peer-checked:opacity-100 transition-opacity" />
            </div>
          </label>
          <label className="flex-1 relative cursor-pointer">
            <input 
              id="paper-size-a3-radio"
              type="radio" 
              name="papersize" 
              checked={config.paperSize === 'A3'}
              onChange={() => handlePaperSizeChange('A3')}
              className="peer sr-only" 
            />
            <div className="p-4 rounded-xl border border-outline-variant/30 peer-checked:border-primary peer-checked:bg-primary/5 transition-all flex justify-between items-center hover:border-primary/30 select-none">
              <span className="text-sm font-bold text-on-surface">A3 Paper (+₹5/pg)</span>
              <CheckCircle2 className="w-5 h-5 text-primary opacity-0 peer-checked:opacity-100 transition-opacity" />
            </div>
          </label>
        </div>
      </div>

      {/* Floating Action & Cost Card */}
      <div className="absolute bottom-[80px] left-0 w-full px-4 z-30">
        <div className="bg-white rounded-2xl shadow-[0_-8px_30px_rgba(26,31,54,0.08)] border border-outline-variant/20 p-4 flex flex-col gap-4">
          <div className="flex justify-between items-start border-b border-outline-variant/10 pb-3">
            <div className="space-y-1">
              <p className="text-[10px] font-extrabold text-on-surface-variant tracking-wider uppercase">
                Estimated Cost Breakdown
              </p>
              <div className="flex flex-wrap gap-1.5 text-xs">
                <span className="bg-surface-container px-2 py-0.5 rounded text-on-surface-variant font-medium">
                  Pages: {file.pages}
                </span>
                <span className="bg-surface-container px-2 py-0.5 rounded text-on-surface-variant font-medium">
                  Printing: ₹{printingCost}
                </span>
                <span className="bg-surface-container px-2 py-0.5 rounded text-on-surface-variant font-medium">
                  Binding: ₹{bindingCost}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-extrabold text-on-surface-variant tracking-wider uppercase">
                Total Amount
              </p>
              <p id="dynamic-total-amount" className="text-2xl font-bold text-primary">
                ₹{totalAmount}
              </p>
            </div>
          </div>
          <button 
            id="continue-to-payment-btn"
            onClick={onContinueToPayment}
            className="w-full bg-primary hover:bg-primary/95 text-white font-bold py-3.5 rounded-xl text-base shadow-lg hover:shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer select-none"
          >
            Continue to Payment
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
