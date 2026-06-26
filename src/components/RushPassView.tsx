import { Zap, ShieldCheck, Clock, Layers, Award, Percent, BadgeAlert } from 'lucide-react';

export default function RushPassView() {
  const benefits = [
    {
      icon: ShieldCheck,
      title: 'Free Spiral Binding',
      desc: 'Save ₹20 on every document. No binding limits.',
    },
    {
      icon: Layers,
      title: 'Free Lamination',
      desc: 'Save ₹30 flat on single-page certificates or thesis covers.',
    },
    {
      icon: Percent,
      title: '15% Off Laser Colors',
      desc: 'Discounted color printing for high-fidelity architectural plans or posters.',
    },
    {
      icon: Clock,
      title: 'Zero-Queue Priority',
      desc: 'Your documents bypass the retail queue and print first instantly.',
    },
  ];

  return (
    <div id="rushpass-view" className="space-y-6 pb-28">
      {/* Glow Pass Status Header */}
      <section id="rushpass-card-glow" className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-container to-primary p-6 text-white shadow-lg shadow-primary-container/20">
        <div className="absolute right-0 top-0 -mr-6 -mt-6 w-28 h-28 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute left-0 bottom-0 -ml-12 -mb-12 w-32 h-32 bg-black/10 rounded-full blur-2xl"></div>
        
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <span className="bg-white/20 text-white font-extrabold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full border border-white/20">
              Active Member
            </span>
            <h2 className="text-2xl font-black tracking-tight mt-2 flex items-center gap-1">
              <Zap className="w-6 h-6 text-yellow-300 fill-yellow-300 animate-pulse" />
              RushPass Premium
            </h2>
          </div>
          <p className="text-right text-xs font-bold text-white/90">
            Renews: 12 Jul 2026
          </p>
        </div>

        {/* Dynamic Saving Tracker */}
        <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-white/20 text-center">
          <div>
            <p className="text-xs font-bold text-white/80">Total Saved</p>
            <p className="text-xl font-black mt-1">₹180</p>
          </div>
          <div className="border-x border-white/10">
            <p className="text-xs font-bold text-white/80">Prints Made</p>
            <p className="text-xl font-black mt-1">14</p>
          </div>
          <div>
            <p className="text-xs font-bold text-white/80">Free Bindings</p>
            <p className="text-xl font-black mt-1">4</p>
          </div>
        </div>
      </section>

      {/* Benefits Title */}
      <section id="rushpass-perks">
        <h3 className="text-lg font-bold text-on-surface mb-3">Your Membership Perks</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <div
                key={idx}
                id={`pass-perk-${idx}`}
                className="bg-white p-4 rounded-2xl shadow-sm border border-outline-variant/15 flex gap-3 hover:border-primary-container/20 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-on-surface">{benefit.title}</h4>
                  <p className="text-xs text-on-surface-variant mt-1 font-medium leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Refer-a-friend promo card */}
      <section id="pass-referral">
        <div className="bg-white rounded-2xl p-4 border border-outline-variant/20 shadow-sm flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-on-surface">Share the speed, get free print points!</h4>
            <p className="text-[11px] text-on-surface-variant font-medium leading-relaxed">
              Refer a batchmate. When they sign up and place their first order, both of you get ₹50 printing credit.
            </p>
          </div>
          <button 
            id="invite-friends-btn"
            className="bg-primary hover:bg-primary/95 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex-shrink-0 active:scale-95 transition-all cursor-pointer"
          >
            Invite Friends
          </button>
        </div>
      </section>
    </div>
  );
}
