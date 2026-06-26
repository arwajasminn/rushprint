import React, { useState, useRef } from 'react';
import { Upload, Search, Star, FileText, BookOpen, FlaskConical, Award, Image as ImageIcon, MoreHorizontal } from 'lucide-react';
import { PrintFile, PrintShop } from '../types';
import { RECENT_FILES, NEARBY_SHOPS } from '../data';

interface HomeViewProps {
  onFileSelect: (file: PrintFile) => void;
  selectedShop: PrintShop | null;
  setSelectedShop: (shop: PrintShop) => void;
  setActiveTab: (tab: 'home' | 'orders' | 'rushpass' | 'profile') => void;
}

export default function HomeView({ onFileSelect, selectedShop, setSelectedShop, setActiveTab }: HomeViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Time-based greeting helper
  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Good Morning';
    if (hours < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  // Handle local file uploads dynamically
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      processUploadedFile(file);
    }
  };

  const processUploadedFile = (file: File) => {
    // Generate realistic random attributes for testing
    const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
    const mockPages = Math.max(1, Math.floor(Math.random() * 15) + 3); // 3 to 18 pages
    
    // Choose a realistic preview image based on file type
    const mockPreviewUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEj4FjYzdnINdiLosdXOUXwq9BcAYrDaQm51Qh_ZUxcnx9YIPGsst3HHbx8Aw8Ig8b90wMbJcSq3xMUNkSj58iAAQTkXz9DS3ZkLrc1PHHU7u-vSqb4qB7Ol7gUwH7QC6Qol0a1LRMI6PZ_3gGobW6n66GFBwvzebvfiaJ9Sv1CQoc6G9-Chzz_0r1SSq_e76ZgAsZPXSO81l57i4hqEk2aFuR9Ze9K65y0akVh9cBNEABZiTEzxdU6beGF_BE5awwGX-LnqY_ryo';

    const newFile: PrintFile = {
      id: `uploaded-${Date.now()}`,
      name: file.name,
      size: `${sizeMB} MB`,
      pages: mockPages,
      previewUrl: mockPreviewUrl,
      timeText: 'Just uploaded'
    };

    onFileSelect(newFile);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processUploadedFile(e.dataTransfer.files[0]);
    }
  };

  // Helper for clicking Quick Print presets
  const handleQuickPrintSelect = (category: string) => {
    let pages = 5;
    let name = `${category.replace(/\s+/g, '_')}_Template.pdf`;
    let preview = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGbiw_aam6dY8kG_LeI_ooIdBnETXihg5uwOs7X1Jnbf7Gz3FMMutMiSzJnI97VIfovob5x9vAEy3Ljm7gAWwLhphfmxEDy49gORT-5hCkmwFhXJaz0L4xfASijYoy5v6jDV15Tx16-qbqAaX5NAX9X2Duj1Rkqvmt8hfhxl-lwqhMX46Y_sVsTpFJHN1eh7Mjq72EqGOaCdd-0YwoqbInetRpf0E9_0CNRO4QqYHlRD97HRU_twsDpp1dq9378reXx6vpJsJNY60';

    if (category === 'Resume Printing') {
      pages = 2;
      name = 'Professional_Resume_A4.pdf';
    } else if (category === 'Certificates') {
      pages = 1;
      name = 'Achievement_Certificate.pdf';
    } else if (category === 'Lab Records') {
      pages = 15;
      name = 'Chemistry_Lab_Log.pdf';
    } else if (category === 'Posters') {
      pages = 1;
      name = 'Event_Poster_A3.pdf';
      preview = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjqaSwyOPw9EU0NQRv35_wZ_274k6XsgvW-xKb7_y-a5LHJLRIs6fCV6_zglKCtYTUL7x7QhPUlSNFXrs41qVgf8p2-kOOylSJmm2A9BlXPXM2PAmi1pSwWRFp3JFO_YpAIvl2nB9y2H5xQlTbqxvyKaXfNvzPMfbHwvJg20CEu_BLbVnwDYz3JBrdOnuxbTziUcFKjwTHM-J3v3ZlKdBeBHY6E3N_Dn3xOYFbYepztaceWRVVevophHu9iIPSmFIpfD6jsULhKhA';
    }

    const file: PrintFile = {
      id: `quick-${Date.now()}`,
      name,
      size: '1.5 MB',
      pages,
      previewUrl: preview,
      timeText: 'Quick Print Preset'
    };
    onFileSelect(file);
  };

  // Filter shops based on query
  const filteredShops = NEARBY_SHOPS.filter(shop =>
    shop.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="home-view" className="space-y-6">
      {/* Hero Greeting */}
      <section id="hero-greeting" className="mb-4">
        <h2 id="hero-welcome-text" className="text-2xl md:text-3xl font-extrabold text-on-surface tracking-tight">
          {getGreeting()}, Arwa 👋
        </h2>
        <p id="hero-sub-text" className="text-body-lg text-on-surface-variant mt-1 font-medium">
          What would you like to print today?
        </p>
      </section>

      {/* Drag & Drop Upload Zone */}
      <section id="file-upload-section">
        <div
          id="upload-dropzone"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all active:scale-[0.99] select-none ${
            isDragging 
              ? 'border-primary bg-primary/5 scale-[1.01]' 
              : 'border-outline-variant bg-white hover:bg-surface-container-low shadow-sm'
          }`}
        >
          <input
            id="hidden-file-input"
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="w-16 h-16 bg-primary-container/10 rounded-full flex items-center justify-center mb-4 text-primary transition-transform hover:scale-110">
            <Upload className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-lg font-bold text-on-surface">Upload PDF</h3>
          <p className="text-sm text-on-surface-variant mt-1">
            Drag and drop or browse files
          </p>
        </div>
      </section>

      {/* Recent Files horizontal scroller */}
      <section id="recent-files-section">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-bold text-on-surface">Recent Files</h3>
          <button 
            id="see-all-files-btn"
            onClick={() => setActiveTab('orders')}
            className="text-sm font-bold text-primary active:scale-95 transition-transform"
          >
            See All
          </button>
        </div>
        <div id="recent-files-scroller" className="flex gap-4 overflow-x-auto hide-scrollbar pb-2 scroll-smooth">
          {RECENT_FILES.map((file) => (
            <div
              key={file.id}
              id={`recent-file-${file.id}`}
              onClick={() => onFileSelect(file)}
              className="min-w-[145px] max-w-[145px] bg-white rounded-xl p-3 shadow-sm border border-outline-variant/20 hover:border-primary/30 cursor-pointer active:scale-95 transition-all flex flex-col justify-between"
            >
              <div className="w-full aspect-[3/4] bg-surface-container-low rounded-lg mb-2 flex items-center justify-center overflow-hidden border border-surface-container">
                <img 
                  className="w-full h-full object-cover transition-transform hover:scale-105" 
                  src={file.previewUrl} 
                  alt={file.name} 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-on-surface truncate" title={file.name}>
                  {file.name}
                </p>
                <p className="text-[11px] font-medium text-on-surface-variant mt-0.5">
                  {file.size} • {file.timeText}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Print Categories */}
      <section id="quick-print-section">
        <h3 className="text-lg font-bold text-on-surface mb-3">Quick Print</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { label: 'Resume Printing', icon: FileText },
            { label: 'Microproject Reports', icon: BookOpen },
            { label: 'Lab Records', icon: FlaskConical },
            { label: 'Certificates', icon: Award },
            { label: 'Posters', icon: ImageIcon },
            { label: 'More', icon: MoreHorizontal },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                id={`quick-print-btn-${idx}`}
                onClick={() => handleQuickPrintSelect(item.label)}
                className="bg-white p-4 rounded-xl flex flex-col items-center justify-center text-center shadow-sm hover:bg-secondary-container/10 transition-colors active:scale-95 border border-outline-variant/10 hover:border-primary-container/30 cursor-pointer"
              >
                <Icon className="w-8 h-8 text-primary-container mb-2" />
                <span className="text-xs font-bold text-on-surface">{item.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Nearby Shops Selection */}
      <section id="nearby-shops-section" className="pb-8">
        <h3 className="text-lg font-bold text-on-surface mb-3">Nearby Shops</h3>
        
        {/* Search Input */}
        <div className="relative mb-3">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5" />
          <input
            id="shop-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-outline-variant/30 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm font-medium transition-all"
            placeholder="Find nearby print partners"
          />
        </div>

        {/* Shop List */}
        <div className="space-y-3">
          {filteredShops.length > 0 ? (
            filteredShops.map((shop) => {
              const isSelected = selectedShop?.id === shop.id;
              return (
                <div
                  key={shop.id}
                  id={`shop-card-${shop.id}`}
                  onClick={() => setSelectedShop(shop)}
                  className={`flex gap-3 bg-white p-3 rounded-xl shadow-sm cursor-pointer active:scale-98 transition-all border ${
                    isSelected 
                      ? 'border-primary ring-2 ring-primary/20' 
                      : 'border-outline-variant/20 hover:border-primary/30'
                  }`}
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-surface-container flex-shrink-0 border border-outline-variant/10">
                    <img 
                      className="w-full h-full object-cover" 
                      src={shop.imageUrl} 
                      alt={shop.name} 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-0.5">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-bold text-on-surface">{shop.name}</h4>
                        <span className="bg-primary-container/10 text-primary-container text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          {shop.timeWalk}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-on-surface-variant mt-0.5">
                        {shop.distance} • {shop.openText}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-primary-container fill-primary-container" />
                      <span className="text-xs font-extrabold text-on-surface">{shop.rating}</span>
                      <span className="text-[11px] font-medium text-on-surface-variant">({shop.reviews})</span>
                      {isSelected && (
                        <span className="ml-auto text-xs font-bold text-primary flex items-center gap-1 animate-pulse">
                          ● Selected Partner
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-sm text-center text-on-surface-variant py-4 bg-white rounded-xl border border-dashed border-outline-variant/30">
              No printing shops found matching "{searchQuery}"
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
