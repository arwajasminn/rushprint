import { useState, useEffect } from 'react';
import { User, Mail, Phone, Leaf, Shield, Check, Save, CreditCard, LifeBuoy, FileCheck, Award } from 'lucide-react';

export default function ProfileView() {
  const [defaultColor, setDefaultColor] = useState<'bw' | 'color'>('bw');
  const [defaultSides, setDefaultSides] = useState<'single' | 'double'>('double');
  const [defaultPaper, setDefaultPaper] = useState<'A4' | 'A3'>('A4');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Load user default choices on mount
  useEffect(() => {
    const color = localStorage.getItem('rushprint_default_color') || 'bw';
    const sides = localStorage.getItem('rushprint_default_sides') || 'double';
    const paper = localStorage.getItem('rushprint_default_paper') || 'A4';
    setDefaultColor(color as 'bw' | 'color');
    setDefaultSides(sides as 'single' | 'double');
    setDefaultPaper(paper as 'A4' | 'A3');
  }, []);

  const handleSaveDefaults = () => {
    localStorage.setItem('rushprint_default_color', defaultColor);
    localStorage.setItem('rushprint_default_sides', defaultSides);
    localStorage.setItem('rushprint_default_paper', defaultPaper);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 2000);
  };

  const avatarUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuB_ER8yXgh2Qh6-sFu18wSUnZGGo-ee4OxwVAxUpFBlZ2Pw9fxOJzoizVdzJQr54KSpSgJyNx72y_O3ep9KU06kBLfWGLjuRxqAzVSjOlb8F6_vr7Udr8YKQbCUpxOs0IyDkVOL6oWD7T-JOT3VdjMLXquoquwXnc7G8V4Yi1b_VSCej_phOIdeDwfQdmOsAXalYJYXlyVsHtvRk6jIhq1bng9fjVcKewAsUn_twDKuwQq7UZzvFMxS2u_0ItlKOrUweGaviEbxYrE";

  return (
    <div id="profile-view" className="space-y-6 pb-28">
      {/* Profile Details Card */}
      <section id="user-info-card" className="bg-white rounded-3xl p-5 shadow-sm border border-outline-variant/10 flex flex-col items-center text-center">
        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary-container/20 shadow-md mb-4">
          <img 
            className="w-full h-full object-cover" 
            src={avatarUrl} 
            alt="Arwa Mansoor" 
            referrerPolicy="no-referrer"
          />
        </div>
        <h2 id="profile-name" className="text-xl font-extrabold text-on-surface">Arwa Mansoor</h2>
        <p className="text-xs font-semibold text-primary-container flex items-center gap-1 mt-1 bg-primary-container/10 px-3 py-1 rounded-full border border-primary-container/20">
          <Shield className="w-3.5 h-3.5 fill-primary-container/20" />
          RushPass Premium Member
        </p>

        {/* Info detail points */}
        <div className="w-full mt-6 space-y-3.5 border-t border-outline-variant/10 pt-5 text-left text-xs font-bold text-on-surface-variant">
          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-primary" />
            <span>arwajmansoor@gmail.com</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-primary" />
            <span>+91 98765 43210</span>
          </div>
        </div>
      </section>

      {/* Printing Statistics */}
      <section id="profile-stats-grid">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white p-4 rounded-2xl border border-outline-variant/10 shadow-sm text-center">
            <FileCheck className="w-5 h-5 text-primary mx-auto mb-1.5" />
            <p className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-wider">Prints</p>
            <p className="text-lg font-black text-on-surface mt-1">46 pg</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-outline-variant/10 shadow-sm text-center">
            <Leaf className="w-5 h-5 text-green-600 mx-auto mb-1.5 animate-pulse" />
            <p className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-wider">CO2 Saved</p>
            <p className="text-lg font-black text-green-600 mt-1">4.6 kg</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-outline-variant/10 shadow-sm text-center">
            <Award className="w-5 h-5 text-yellow-500 mx-auto mb-1.5" />
            <p className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-wider">Level</p>
            <p className="text-lg font-black text-on-surface mt-1">Gold</p>
          </div>
        </div>
      </section>

      {/* Default Printing Preferences panel */}
      <section id="defaults-settings-panel" className="bg-white rounded-3xl p-5 shadow-sm border border-outline-variant/10 space-y-4">
        <div>
          <h3 className="text-sm font-bold text-on-surface">Default Print Settings</h3>
          <p className="text-[11px] text-on-surface-variant font-medium mt-0.5">
            Pre-configure how we load new documents in the customize view.
          </p>
        </div>

        <div className="space-y-4 pt-2">
          {/* Default Color */}
          <div className="space-y-2">
            <label className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-wider block">
              Default Color Mode
            </label>
            <div className="flex bg-surface-container p-1 rounded-xl">
              <button
                onClick={() => setDefaultColor('bw')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg cursor-pointer ${
                  defaultColor === 'bw' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant'
                }`}
              >
                Black & White
              </button>
              <button
                onClick={() => setDefaultColor('color')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg cursor-pointer ${
                  defaultColor === 'color' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant'
                }`}
              >
                Color
              </button>
            </div>
          </div>

          {/* Default Sides */}
          <div className="space-y-2">
            <label className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-wider block">
              Default Sides
            </label>
            <div className="flex bg-surface-container p-1 rounded-xl">
              <button
                onClick={() => setDefaultSides('single')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg cursor-pointer ${
                  defaultSides === 'single' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant'
                }`}
              >
                Single-sided
              </button>
              <button
                onClick={() => setDefaultSides('double')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg cursor-pointer ${
                  defaultSides === 'double' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant'
                }`}
              >
                Double-sided
              </button>
            </div>
          </div>

          {/* Default Paper Size */}
          <div className="space-y-2">
            <label className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-wider block">
              Default Paper Size
            </label>
            <div className="flex bg-surface-container p-1 rounded-xl">
              <button
                onClick={() => setDefaultPaper('A4')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg cursor-pointer ${
                  defaultPaper === 'A4' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant'
                }`}
              >
                A4 (Standard)
              </button>
              <button
                onClick={() => setDefaultPaper('A3')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg cursor-pointer ${
                  defaultPaper === 'A3' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant'
                }`}
              >
                A3 (Architectural)
              </button>
            </div>
          </div>

          {/* Save Button */}
          <button
            id="save-defaults-btn"
            onClick={handleSaveDefaults}
            className={`w-full font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              saveSuccess 
                ? 'bg-green-600 text-white shadow-md' 
                : 'bg-primary hover:bg-primary/95 text-white shadow-sm hover:shadow-primary/10 active:scale-95'
            }`}
          >
            {saveSuccess ? (
              <>
                <Check className="w-4 h-4 animate-bounce" />
                <span>Defaults Configured & Saved!</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Printing Defaults</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* Helpful Quick Links list */}
      <section id="profile-links-list" className="bg-white rounded-3xl p-3 shadow-sm border border-outline-variant/10 space-y-1">
        <button className="w-full flex justify-between items-center px-4 py-3 text-xs font-bold text-on-surface-variant hover:bg-surface-container-low rounded-xl transition-all">
          <span className="flex items-center gap-3">
            <CreditCard className="w-4.5 h-4.5 text-primary" />
            Billing History & Invoices
          </span>
          <span className="text-slate-300">→</span>
        </button>
        <button className="w-full flex justify-between items-center px-4 py-3 text-xs font-bold text-on-surface-variant hover:bg-surface-container-low rounded-xl transition-all">
          <span className="flex items-center gap-3">
            <LifeBuoy className="w-4.5 h-4.5 text-primary" />
            24/7 Rapid Helpdesk Chat
          </span>
          <span className="text-slate-300">→</span>
        </button>
      </section>
    </div>
  );
}
