import { useState, useEffect } from 'react';
import { FileText, MapPin, CheckCircle2, Clock, Play, HelpCircle, Ban, Receipt, Copy, Loader2 } from 'lucide-react';
import { Order } from '../types';

export default function OrdersView() {
  const [orders, setOrders] = useState<Order[]>([]);

  // Load and seed orders if empty
  useEffect(() => {
    const loadOrders = () => {
      const stored = localStorage.getItem('rushprint_orders');
      if (stored) {
        setOrders(JSON.parse(stored));
      } else {
        // Seed some beautiful historic completed orders
        const seededOrders: Order[] = [
          {
            id: 'RP-482931',
            date: '24 Jun 2026, 04:30 PM',
            shop: {
              id: 'copycloud',
              name: 'CopyCloud Express',
              distance: '0.4 km',
              openText: 'Open until 10 PM',
              rating: '4.9',
              reviews: '120+',
              timeWalk: '8 MINS',
              imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWS2a2g0Iq9CtNMlkLtqySFbZtWzGtA0lVNCfaqDi2KHwPMzWaa7F_giDQwHpYIM8Pbh2WwOvh019HL5dlMomibNUhxdPHm2Q27ZV6WBHkzC1sH2_tt4-QXpQiNTjkZ_0OBz2Eq2Ev7majJ_4KTmfPmmRk_zEj2hwuywwoXXPQjwA05YPo2zeZO6zSPFudMn8iJLefloIx5aYJABxqTKInbshgXuklvDCIUFnCeGMC2xdade56P4DlYdlHy9da2VmMbaq3EadHRR8'
            },
            config: {
              file: {
                id: 'seeded-resume',
                name: 'Resume_V2.pdf',
                size: '1.2 MB',
                pages: 2,
                previewUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGbiw_aam6dY8kG_LeI_ooIdBnETXihg5uwOs7X1Jnbf7Gz3FMMutMiSzJnI97VIfovob5x9vAEy3Ljm7gAWwLhphfmxEDy49gORT-5hCkmwFhXJaz0L4xfASijYoy5v6jDV15Tx16-qbqAaX5NAX9X2Duj1Rkqvmt8hfhxl-lwqhMX46Y_sVsTpFJHN1eh7Mjq72EqGOaCdd-0YwoqbInetRpf0E9_0CNRO4QqYHlRD97HRU_twsDpp1dq9378reXx6vpJsJNY60',
                timeText: '3 days ago'
              },
              copies: 1,
              colorMode: 'bw',
              sides: 'double',
              binding: 'none',
              paperSize: 'A4'
            },
            totalAmount: 7, // 2 pages double B&W (₹4) + none (₹0) + ₹3 fee
            status: 'pickedup',
            pickupOtp: '8921',
            pagesBreakdown: 2,
            printingCost: 4,
            bindingCost: 0
          },
          {
            id: 'RP-104928',
            date: '19 Jun 2026, 11:15 AM',
            shop: {
              id: 'printpal',
              name: 'PrintPal Studio',
              distance: '1.2 km',
              openText: 'Open 24/7',
              rating: '4.7',
              reviews: '80+',
              timeWalk: '12 MINS',
              imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCA3tvMVjVAT91pVzF_07p0Xwq2_MnpLoVa0FUg1HhERGFq2g-Am3rP158z3E0ADap9NtcZG0TPHwF684JPWtfIPMfDyMqrYmgZvwcZxtavsvfy6HUEgrw9tAWwuqdw9lRxy5uJ0_Ze6Mhjm6N3G6Xl1LPJZzajdwNE5XnD2z_oUSuwO2z2tVcMR9YRH96mKZ5DnRex12SmO0qlWp0U4VknVWCwmaphHgTQAczKtBZnzvjm54K-3TpeoPHN6uSb4-HW_jm6YHpt8t4'
            },
            config: {
              file: {
                id: 'seeded-floorplan',
                name: 'Floor_Plan.pdf',
                size: '5.1 MB',
                pages: 8,
                previewUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjqaSwyOPw9EU0NQRv35_wZ_274k6XsgvW-xKb7_y-a5LHJLRIs6fCV6_zglKCtYTUL7x7QhPUlSNFXrs41qVgf8p2-kOOylSJmm2A9BlXPXM2PAmi1pSwWRFp3JFO_YpAIvl2nB9y2H5xQlTbqxvyKaXfNvzPMfbHwvJg20CEu_BLbVnwDYz3JBrdOnuxbTziUcFKjwTHM-J3v3ZlKdBeBHY6E3N_Dn3xOYFbYepztaceWRVVevophHu9iIPSmFIpfD6jsULhKhA',
                timeText: '1 week ago'
              },
              copies: 1,
              colorMode: 'color',
              sides: 'single',
              binding: 'spiral',
              paperSize: 'A4'
            },
            totalAmount: 103, // 8 pages color single (₹80) + spiral (₹20) + ₹3 fee
            status: 'pickedup',
            pickupOtp: '3941',
            pagesBreakdown: 8,
            printingCost: 80,
            bindingCost: 20
          }
        ];
        localStorage.setItem('rushprint_orders', JSON.stringify(seededOrders));
        setOrders(seededOrders);
      }
    };

    loadOrders();
  }, []);

  // Simulator: transition any active order ('sending' or 'printing') to next state
  const handleSimulateProgress = (orderId: string) => {
    const updatedOrders = orders.map((o) => {
      if (o.id === orderId) {
        let nextStatus: Order['status'] = o.status;
        if (o.status === 'sending') nextStatus = 'printing';
        else if (o.status === 'printing') nextStatus = 'ready';
        else if (o.status === 'ready') nextStatus = 'pickedup';

        return { ...o, status: nextStatus };
      }
      return o;
    });

    localStorage.setItem('rushprint_orders', JSON.stringify(updatedOrders));
    setOrders(updatedOrders);
  };

  // Cancel order trigger
  const handleCancelOrder = (orderId: string) => {
    const updatedOrders = orders.map((o) => {
      if (o.id === orderId && (o.status === 'sending' || o.status === 'printing')) {
        return { ...o, status: 'cancelled' as const };
      }
      return o;
    });

    localStorage.setItem('rushprint_orders', JSON.stringify(updatedOrders));
    setOrders(updatedOrders);
  };

  // Helper for status styles
  const getStatusDetails = (status: Order['status']) => {
    switch (status) {
      case 'sending':
        return {
          bg: 'bg-blue-50 text-blue-600 border-blue-200',
          label: 'Sending to Shop',
          icon: Loader2,
          spin: true,
          desc: 'Rerouting and verifying files at the printer node...'
        };
      case 'printing':
        return {
          bg: 'bg-amber-50 text-amber-600 border-amber-200',
          label: 'Printing Active',
          icon: Clock,
          spin: false,
          desc: 'Document is undergoing high-speed laser printing...'
        };
      case 'ready':
        return {
          bg: 'bg-green-50 text-green-600 border-green-200 animate-pulse',
          label: 'Ready for Pickup',
          icon: CheckCircle2,
          spin: false,
          desc: 'Your prints are laminated/bound and placed in locker...'
        };
      case 'pickedup':
        return {
          bg: 'bg-surface-container text-on-surface-variant border-surface-container-high',
          label: 'Order Fulfilled',
          icon: CheckCircle2,
          spin: false,
          desc: 'Collected from pickup desk.'
        };
      case 'cancelled':
        return {
          bg: 'bg-red-50 text-red-600 border-red-200',
          label: 'Cancelled',
          icon: Ban,
          spin: false,
          desc: 'Refunded back to payment source.'
        };
    }
  };

  return (
    <div id="orders-view" className="space-y-6 pb-28">
      {/* Tab intro text */}
      <section id="orders-intro">
        <h2 className="text-xl font-bold text-on-surface">Your Orders Tracker</h2>
        <p className="text-xs text-on-surface-variant mt-0.5">
          Track real-time laser printer progress and retrieve pickup OTPs.
        </p>
      </section>

      {/* Simulator Notice */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-3 text-xs text-primary font-medium leading-relaxed">
        <strong>⚡ Printer Simulation Tool:</strong> You can click the <strong>"Simulate Progress"</strong> action inside any active order card below to move the printing nodes forward (Upload → Laser Print → Locker Ready)!
      </div>

      {/* List of Orders */}
      <div className="space-y-4">
        {orders.length > 0 ? (
          orders.map((order) => {
            const statusStyle = getStatusDetails(order.status);
            const StatusIcon = statusStyle.icon;
            const isActive = order.status === 'sending' || order.status === 'printing' || order.status === 'ready';

            return (
              <div
                key={order.id}
                id={`order-card-${order.id}`}
                className="bg-white rounded-2xl p-4 shadow-sm border border-outline-variant/10 space-y-4 relative overflow-hidden"
              >
                {/* Top status bar */}
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-extrabold text-on-surface-variant font-mono">
                    {order.id}
                  </span>
                  <div className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full border ${statusStyle.bg}`}>
                    <StatusIcon className={`w-3.5 h-3.5 ${statusStyle.spin ? 'animate-spin' : ''}`} />
                    <span>{statusStyle.label}</span>
                  </div>
                </div>

                {/* Main body info */}
                <div className="flex gap-3 pt-1">
                  <div className="w-16 h-20 rounded-lg overflow-hidden bg-surface-container flex-shrink-0 border border-outline-variant/10">
                    <img 
                      className="w-full h-full object-cover" 
                      src={order.config.file.previewUrl} 
                      alt={order.config.file.name} 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 space-y-1 min-w-0">
                    <h3 className="text-sm font-bold text-on-surface truncate">
                      {order.config.file.name}
                    </h3>
                    <p className="text-[11px] text-on-surface-variant font-semibold">
                      Shop: <span className="text-on-surface font-bold">{order.shop.name}</span>
                    </p>
                    <p className="text-[11px] text-on-surface-variant font-medium">
                      Date: {order.date}
                    </p>
                    <p className="text-[11px] font-bold text-primary-container uppercase tracking-wide">
                      {order.config.copies} copy • {order.config.file.pages} pgs • {order.config.colorMode === 'bw' ? 'B&W' : 'Color'} • {order.config.sides === 'single' ? 'Single' : 'Double'} • {order.config.binding} binding
                    </p>
                  </div>
                </div>

                {/* OTP Drawer if active */}
                {isActive && (
                  <div className="bg-surface-container-low border border-outline-variant/30 rounded-xl p-3 flex justify-between items-center">
                    <div>
                      <p className="text-[9px] font-extrabold text-on-surface-variant uppercase tracking-wider">
                        Share OTP at pickup desk
                      </p>
                      <p className="text-lg font-black text-primary tracking-widest mt-0.5">
                        {order.pickupOtp}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-extrabold text-on-surface-variant uppercase tracking-wider">
                        Partner location
                      </p>
                      <p className="text-xs font-bold text-on-surface mt-0.5 flex items-center justify-end gap-1">
                        <MapPin className="w-3.5 h-3.5 text-primary" />
                        {order.shop.name} ({order.shop.distance})
                      </p>
                    </div>
                  </div>
                )}

                {/* Order total & Simulator controllers */}
                <div className="flex justify-between items-center pt-3 border-t border-dashed border-outline-variant/20 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-on-surface">
                    <Receipt className="w-4 h-4 text-on-surface-variant" />
                    <span>Paid ₹{order.totalAmount}</span>
                  </div>

                  <div className="flex gap-2">
                    {/* Active simulator button */}
                    {isActive && (
                      <button
                        id={`simulate-btn-${order.id}`}
                        onClick={() => handleSimulateProgress(order.id)}
                        className="bg-primary/10 hover:bg-primary/20 text-primary font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 active:scale-95 transition-all cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-primary" />
                        Simulate Progress
                      </button>
                    )}

                    {/* Active cancel button */}
                    {(order.status === 'sending' || order.status === 'printing') && (
                      <button
                        id={`cancel-btn-${order.id}`}
                        onClick={() => handleCancelOrder(order.id)}
                        className="bg-red-50 hover:bg-red-100 text-red-600 font-bold px-3 py-1.5 rounded-lg active:scale-95 transition-all cursor-pointer"
                      >
                        Cancel Print
                      </button>
                    )}
                  </div>
                </div>

                {/* Help guide descriptive text based on state */}
                <p className="text-[10px] text-on-surface-variant font-medium mt-1 leading-relaxed bg-surface/50 p-2 rounded">
                  {statusStyle.desc}
                </p>
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-outline-variant/20 p-6">
            <Receipt className="w-12 h-12 text-on-surface-variant/40 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-on-surface">No print orders found</h3>
            <p className="text-xs text-on-surface-variant mt-1">
              Select or upload a PDF document from Home to send your first rapid print order!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
