export interface PrintFile {
  id: string;
  name: string;
  size: string;
  pages: number;
  previewUrl: string;
  timeText: string;
}

export interface PrintConfig {
  file: PrintFile;
  copies: number;
  colorMode: 'bw' | 'color';
  sides: 'single' | 'double';
  binding: 'spiral' | 'lamination' | 'none';
  paperSize: 'A4' | 'A3';
}

export interface PrintShop {
  id: string;
  name: string;
  distance: string;
  openText: string;
  rating: string;
  reviews: string;
  timeWalk: string;
  imageUrl: string;
}

export interface Order {
  id: string;
  date: string;
  shop: PrintShop;
  config: PrintConfig;
  totalAmount: number;
  status: 'sending' | 'printing' | 'ready' | 'pickedup' | 'cancelled';
  pickupOtp: string;
  pagesBreakdown: number;
  printingCost: number;
  bindingCost: number;
}
