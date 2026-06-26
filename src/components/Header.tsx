import { ArrowLeft, Bell } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onBack?: () => void;
  onProfileClick?: () => void;
  title?: string;
}

export default function Header({ currentView, onBack, onProfileClick, title }: HeaderProps) {
  const avatarUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuB_ER8yXgh2Qh6-sFu18wSUnZGGo-ee4OxwVAxUpFBlZ2Pw9fxOJzoizVdzJQr54KSpSgJyNx72y_O3ep9KU06kBLfWGLjuRxqAzVSjOlb8F6_vr7Udr8YKQbCUpxOs0IyDkVOL6oWD7T-JOT3VdjMLXquoquwXnc7G8V4Yi1b_VSCej_phOIdeDwfQdmOsAXalYJYXlyVsHtvRk6jIhq1bng9fjVcKewAsUn_twDKuwQq7UZzvFMxS2u_0ItlKOrUweGaviEbxYrE";

  if (currentView === 'home') {
    return (
      <header id="app-header" className="bg-white border-b border-surface-container flex justify-between items-center w-full px-4 py-3 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <button 
            id="header-profile-btn"
            onClick={onProfileClick}
            className="w-10 h-10 rounded-full bg-surface-container overflow-hidden active:scale-95 cursor-pointer border border-outline-variant/30 transition-transform"
          >
            <img 
              className="w-full h-full object-cover" 
              src={avatarUrl} 
              alt="Arwa Mansoor" 
            />
          </button>
          <h1 id="header-logo" className="text-2xl font-bold text-primary tracking-tight">RushPrint</h1>
        </div>
        <button id="header-notif-btn" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-low transition-colors active:scale-95">
          <Bell className="w-6 h-6 text-on-surface-variant" />
        </button>
      </header>
    );
  }

  return (
    <header id="app-header" className="bg-white border-b border-surface-container flex justify-between items-center w-full px-4 py-3 sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-2">
        {onBack && (
          <button 
            id="header-back-btn"
            onClick={onBack}
            className="p-1 rounded-full text-primary hover:bg-surface-container-low transition-colors active:scale-95"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
        )}
        <h1 id="header-title" className="text-xl font-bold text-primary capitalize">
          {title || currentView}
        </h1>
      </div>
      <div className="flex items-center gap-3">
        <button id="header-notif-btn-alt" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-low transition-colors active:scale-95">
          <Bell className="w-5 h-5 text-on-surface-variant" />
        </button>
        <button 
          id="header-avatar-btn-alt"
          onClick={onProfileClick}
          className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center overflow-hidden active:scale-95 cursor-pointer border border-outline-variant/30 transition-transform"
        >
          <img 
            className="w-full h-full object-cover" 
            src={avatarUrl} 
            alt="Arwa Mansoor" 
          />
        </button>
      </div>
    </header>
  );
}
