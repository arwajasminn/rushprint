import { Home, Receipt, Zap, User } from 'lucide-react';

interface BottomNavBarProps {
  activeTab: 'home' | 'orders' | 'rushpass' | 'profile';
  setActiveTab: (tab: 'home' | 'orders' | 'rushpass' | 'profile') => void;
}

export default function BottomNavBar({ activeTab, setActiveTab }: BottomNavBarProps) {
  const tabs = [
    { id: 'home' as const, label: 'Home', icon: Home },
    { id: 'orders' as const, label: 'Orders', icon: Receipt },
    { id: 'rushpass' as const, label: 'RushPass', icon: Zap },
    { id: 'profile' as const, label: 'Profile', icon: User },
  ];

  return (
    <nav 
      id="bottom-nav-bar" 
      className="absolute bottom-0 left-0 w-full z-40 flex justify-around items-center px-4 pb-5 pt-3 bg-white/95 backdrop-blur-md border-t border-outline-variant/15 shadow-[0_-4px_20px_rgba(26,31,54,0.06)] rounded-t-2xl"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            id={`nav-tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-2xl transition-all duration-200 active:scale-90 select-none ${
              isActive 
                ? 'bg-primary text-white shadow-sm' 
                : 'text-on-secondary-container hover:text-primary'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[11px] font-semibold mt-0.5 tracking-wide">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
