import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Header from './components/Header';
import BottomNavBar from './components/BottomNavBar';
import HomeView from './components/HomeView';
import CustomizeView from './components/CustomizeView';
import CheckoutView from './components/CheckoutView';
import OrdersView from './components/OrdersView';
import RushPassView from './components/RushPassView';
import ProfileView from './components/ProfileView';
import { PrintFile, PrintShop, PrintConfig } from './types';
import { NEARBY_SHOPS } from './data';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [activeTab, setActiveTab] = useState<'home' | 'orders' | 'rushpass' | 'profile'>('home');
  const [timeText, setTimeText] = useState('12:00 PM');
  
  // Real-time system clock tracker for status bar
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12;
      setTimeText(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);
  
  // App-level domain states
  const [selectedFile, setSelectedFile] = useState<PrintFile | null>(null);
  const [selectedShop, setSelectedShop] = useState<PrintShop | null>(NEARBY_SHOPS[0]); // default to CopyCloud Express
  const [printConfig, setPrintConfig] = useState<PrintConfig | null>(null);

  // Synchronize bottom nav bar changes with the view
  const handleTabChange = (tab: 'home' | 'orders' | 'rushpass' | 'profile') => {
    setActiveTab(tab);
    
    if (tab === 'home') {
      // If a file is currently active, return to its customization page
      if (selectedFile) {
        setCurrentView('customize');
      } else {
        setCurrentView('home');
      }
    } else {
      setCurrentView(tab);
    }
  };

  // Triggered when a file is selected (either mock, custom, or uploaded)
  const handleFileSelect = (file: PrintFile) => {
    // Load default preferences from localStorage to customize initial setup
    const defaultColor = (localStorage.getItem('rushprint_default_color') || 'bw') as 'bw' | 'color';
    const defaultSides = (localStorage.getItem('rushprint_default_sides') || 'double') as 'single' | 'double';
    const defaultPaper = (localStorage.getItem('rushprint_default_paper') || 'A4') as 'A4' | 'A3';

    setSelectedFile(file);
    setPrintConfig({
      file,
      copies: 1,
      colorMode: defaultColor,
      sides: defaultSides,
      binding: 'none',
      paperSize: defaultPaper
    });

    setCurrentView('customize');
    setActiveTab('home');
  };

  // Reset print file state and go back to main uploader
  const handleBackToHomeUploader = () => {
    setSelectedFile(null);
    setPrintConfig(null);
    setCurrentView('home');
    setActiveTab('home');
  };

  // Checkout transitions
  const handleOrderPlaced = () => {
    // Once order placed successfully, wipe selected file state
    setSelectedFile(null);
    setPrintConfig(null);
    setCurrentView('orders');
    setActiveTab('orders');
  };

  // Dynamic header rendering
  const getHeaderTitle = () => {
    if (currentView === 'customize') return 'Customize Print';
    if (currentView === 'checkout') return 'Secure Payment';
    if (currentView === 'orders') return 'My Orders';
    if (currentView === 'rushpass') return 'RushPass Benefits';
    if (currentView === 'profile') return 'My Profile';
    return '';
  };

  return (
    <div id="desktop-wrapper" className="min-h-screen bg-slate-100 flex items-center justify-center p-0 md:py-6 md:px-4 font-sans antialiased">
      <div 
        id="app-container" 
        className="w-full min-h-screen md:min-h-0 md:h-[840px] md:w-[412px] md:rounded-[40px] md:border-[12px] md:border-slate-950 md:shadow-[0_24px_60px_-15px_rgba(26,31,54,0.3)] bg-surface flex flex-col relative overflow-hidden select-none animate-fade-in"
      >
        
        {/* Mock Smartphone Status Bar (shows on desktop screens only) */}
        <div className="hidden md:flex justify-between items-center px-6 pt-3 pb-1 bg-white text-[11px] font-bold text-on-surface select-none z-50 relative border-b border-surface-container/30">
          <span>{timeText}</span>
          
          {/* Dynamic Island / Bezel notch */}
          <div className="w-24 h-4 bg-slate-950 rounded-full flex-shrink-0 absolute left-1/2 -translate-x-1/2 top-1.5 flex items-center justify-center border border-slate-900">
            <div className="w-2 h-2 rounded-full bg-slate-900 border border-slate-800 ml-auto mr-3"></div>
          </div>
          
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-on-surface-variant">
            <div className="flex items-end gap-[1.5px] h-2.5">
              <div className="w-[2px] h-[3px] bg-on-surface rounded-full"></div>
              <div className="w-[2px] h-[5px] bg-on-surface rounded-full"></div>
              <div className="w-[2px] h-[7px] bg-on-surface rounded-full"></div>
              <div className="w-[2px] h-[9px] bg-on-surface rounded-full"></div>
            </div>
            <span className="font-semibold tracking-wide text-[9px] opacity-80">LTE</span>
            <div className="w-5 h-2.5 border border-on-surface-variant rounded-[4px] p-[1.5px] flex items-center">
              <div className="h-full w-4/5 bg-on-surface rounded-[1px]"></div>
            </div>
          </div>
        </div>

        {/* Dynamic Navigation Header */}
        <Header
          currentView={currentView}
          title={getHeaderTitle()}
          onBack={
            currentView === 'customize' 
              ? handleBackToHomeUploader 
              : currentView === 'checkout' 
              ? () => setCurrentView('customize') 
              : undefined
          }
          onProfileClick={() => handleTabChange('profile')}
        />

        {/* Main viewport with motion transitions */}
        <main id="app-main-viewport" className="flex-1 px-4 pt-4 pb-32 overflow-y-auto hide-scrollbar bg-surface">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentView}-${selectedFile?.id || 'none'}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className="w-full"
            >
              {currentView === 'home' && (
                <HomeView
                  onFileSelect={handleFileSelect}
                  selectedShop={selectedShop}
                  setSelectedShop={setSelectedShop}
                  setActiveTab={handleTabChange}
                />
              )}

              {currentView === 'customize' && selectedFile && printConfig && (
                <CustomizeView
                  file={selectedFile}
                  config={printConfig}
                  setConfig={setPrintConfig}
                  onContinueToPayment={() => setCurrentView('checkout')}
                />
              )}

              {currentView === 'checkout' && printConfig && selectedShop && (
                <CheckoutView
                  config={printConfig}
                  shop={selectedShop}
                  onOrderPlaced={handleOrderPlaced}
                  onCancel={() => setCurrentView('customize')}
                />
              )}

              {currentView === 'orders' && <OrdersView />}

              {currentView === 'rushpass' && <RushPassView />}

              {currentView === 'profile' && <ProfileView />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Sticky Bottom Navigation Tabs */}
        <BottomNavBar 
          activeTab={activeTab} 
          setActiveTab={handleTabChange} 
        />
      </div>
    </div>
  );
}
