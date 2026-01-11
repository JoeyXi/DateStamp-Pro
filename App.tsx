
import React, { useState, useRef, useEffect } from 'react';
import { 
  Copy, 
  Download, 
  Settings2, 
  Palette, 
  Calendar as CalendarIcon, 
  Sparkles,
  RefreshCw,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { DateFormat, Shape, FontStyle } from './types';
import { PRESETS, FORMAT_LABELS } from './constants';
import { generateStyleFromAI } from './geminiService';
import * as htmlToImage from 'html-to-image';

const App: React.FC = () => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [format, setFormat] = useState<DateFormat>(DateFormat.CN_SHORT);
  const [bgColor, setBgColor] = useState('#1a1a1a');
  const [textColor, setTextColor] = useState('#ffffff');
  const [borderColor, setBorderColor] = useState('#333333');
  const [borderWidth, setBorderWidth] = useState(2);
  const [fontSize, setFontSize] = useState(24);
  const [padding, setPadding] = useState(16);
  const [shape, setShape] = useState<Shape>(Shape.ROUNDED);
  const [font, setFont] = useState<FontStyle>(FontStyle.SANS);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const stampRef = useRef<HTMLDivElement>(null);

  const formatDate = (dateStr: string, fmt: DateFormat) => {
    const d = new Date(dateStr);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const monthName = monthNames[d.getMonth()];

    switch (fmt) {
      case DateFormat.MM_DD: return `${month}/${day}`;
      case DateFormat.YYYY_MM_DD: return `${year}-${month}-${day}`;
      case DateFormat.MMM_DD: return `${monthName} ${day}`;
      case DateFormat.CN_SHORT: return `${month}月${day}日`;
      case DateFormat.CN_LONG: return `${year}年${month}月${day}日`;
      case DateFormat.STACKED: return (
        <div className="flex flex-col items-center leading-tight">
          <span className="text-[0.6em] opacity-80 uppercase tracking-widest">{monthName}</span>
          <span className="font-bold">{day}</span>
        </div>
      );
      default: return `${month}/${day}`;
    }
  };

  const getShapeClasses = (s: Shape) => {
    switch (s) {
      case Shape.SQUARE: return 'rounded-none';
      case Shape.ROUNDED: return 'rounded-xl';
      case Shape.CIRCLE: return 'rounded-full aspect-square flex items-center justify-center';
      case Shape.PILL: return 'rounded-full px-8';
    }
  };

  const applyPreset = (p: typeof PRESETS[0]) => {
    setBgColor(p.bgColor);
    setTextColor(p.textColor);
    setBorderColor(p.borderColor);
    setFont(p.font);
    setShape(p.shape);
  };

  const handleAiSuggest = async () => {
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);
    const result = await generateStyleFromAI(aiPrompt);
    if (result) {
      setBgColor(result.bgColor);
      setTextColor(result.textColor);
      setBorderColor(result.borderColor);
      setFont(result.font as FontStyle);
      setShape(result.shape as Shape);
    }
    setIsAiLoading(false);
  };

  const copyToClipboard = async () => {
    if (!stampRef.current) return;
    try {
      // Create a blob from the div using html-to-image
      const blob = await htmlToImage.toBlob(stampRef.current, {
        pixelRatio: 2,
        backgroundColor: null
      });
      if (blob) {
        const item = new ClipboardItem({ 'image/png': blob });
        await navigator.clipboard.write([item]);
        setCopyStatus('success');
        setTimeout(() => setCopyStatus('idle'), 2000);
      }
    } catch (error) {
      console.error('Failed to copy', error);
      setCopyStatus('error');
      setTimeout(() => setCopyStatus('idle'), 2000);
    }
  };

  const downloadImage = async () => {
    if (!stampRef.current) return;
    const dataUrl = await htmlToImage.toPng(stampRef.current);
    const link = document.createElement('a');
    link.download = `date-stamp-${date}.png`;
    link.href = dataUrl;
    link.click();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4 sticky top-0 z-20 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <CalendarIcon size={24} />
            </div>
            <div>
              <h1 className="font-bold text-xl text-slate-900">DateStamp Pro</h1>
              <p className="text-xs text-slate-500 font-medium">Create elegant date icons for blogs & socials</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={copyToClipboard}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold transition-all shadow-md active:scale-95 ${
                copyStatus === 'success' 
                  ? 'bg-green-500 text-white' 
                  : copyStatus === 'error'
                  ? 'bg-red-500 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              {copyStatus === 'success' ? <CheckCircle2 size={18} /> : copyStatus === 'error' ? <AlertCircle size={18} /> : <Copy size={18} />}
              {copyStatus === 'success' ? 'Copied Image!' : copyStatus === 'error' ? 'Copy Failed' : 'Copy as Image'}
            </button>
            <button 
              onClick={downloadImage}
              className="p-2.5 text-slate-600 hover:bg-slate-100 rounded-full transition-colors border border-slate-200"
              title="Download PNG"
            >
              <Download size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 p-6">
        {/* Left: Preview Section */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-white rounded-3xl p-12 border border-slate-200 shadow-xl flex items-center justify-center min-h-[400px] relative overflow-hidden">
             {/* Checkerboard background for transparency preview */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
            
            <div 
              ref={stampRef}
              className={`${getShapeClasses(shape)} shadow-2xl transition-all duration-300`}
              style={{
                backgroundColor: bgColor,
                color: textColor,
                border: `${borderWidth}px solid ${borderColor}`,
                padding: `${padding}px`,
                fontSize: `${fontSize}px`,
                fontFamily: font,
                lineHeight: 1.1,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center'
              }}
            >
              {formatDate(date, format)}
            </div>
          </div>

          {/* AI Suggestions */}
          <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4 text-indigo-700 font-bold uppercase tracking-wider text-xs">
              <Sparkles size={16} />
              AI Magic Stylist
            </div>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Describe a theme (e.g. 'Cozy Autumn Morning' or 'Cyberpunk Night')"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                className="flex-1 bg-white border border-indigo-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
              />
              <button 
                onClick={handleAiSuggest}
                disabled={isAiLoading}
                className="bg-white border border-indigo-200 hover:bg-indigo-600 hover:text-white transition-all p-3 rounded-xl shadow-sm disabled:opacity-50"
              >
                {isAiLoading ? <RefreshCw className="animate-spin" size={20} /> : <Sparkles size={20} />}
              </button>
            </div>
          </div>

          {/* Tips */}
          <div className="text-slate-500 text-sm px-4">
            <p className="flex items-center gap-2">
              <Settings2 size={14} />
              Tip: Copy as image to ensure visual fidelity across all editors (WeChat, Notion, etc).
            </p>
          </div>
        </div>

        {/* Right: Controls Section */}
        <div className="lg:col-span-5 flex flex-col gap-6 h-[calc(100vh-140px)] overflow-y-auto pr-2 custom-scrollbar">
          {/* Presets */}
          <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Palette size={18} className="text-indigo-500" />
              Presets
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {PRESETS.map((p) => (
                <button 
                  key={p.name}
                  onClick={() => applyPreset(p)}
                  className="flex items-center gap-3 p-3 border border-slate-100 rounded-xl hover:border-indigo-300 hover:bg-indigo-50 transition-all text-left"
                >
                  <div className="w-8 h-8 rounded-lg shadow-inner" style={{ backgroundColor: p.bgColor }}></div>
                  <span className="text-xs font-medium text-slate-700">{p.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Basic Config */}
          <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Settings2 size={18} className="text-indigo-500" />
              Configuration
            </h3>
            
            <div className="space-y-6">
              {/* Date & Format */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500">Target Date</label>
                  <input 
                    type="date" 
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500">Format</label>
                  <select 
                    value={format}
                    onChange={(e) => setFormat(e.target.value as DateFormat)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {Object.entries(DateFormat).map(([key, val]) => (
                      <option key={key} value={val}>{FORMAT_LABELS[val]}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Layout Controls */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-xs font-bold text-slate-500">Font Size ({fontSize}px)</label>
                  </div>
                  <input 
                    type="range" min="12" max="120" value={fontSize}
                    onChange={(e) => setFontSize(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-xs font-bold text-slate-500">Padding ({padding}px)</label>
                  </div>
                  <input 
                    type="range" min="4" max="100" value={padding}
                    onChange={(e) => setPadding(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
              </div>

              {/* Font & Shape */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500">Font Family</label>
                  <select 
                    value={font}
                    onChange={(e) => setFont(e.target.value as FontStyle)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm"
                  >
                    {Object.entries(FontStyle).map(([key, val]) => (
                      <option key={key} value={val}>{key.replace('_', ' ')}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500">Shape</label>
                  <select 
                    value={shape}
                    onChange={(e) => setShape(e.target.value as Shape)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm"
                  >
                    {Object.values(Shape).map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Colors */}
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 block">Background</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer p-0 border-none" />
                    <span className="text-[10px] font-mono uppercase">{bgColor}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 block">Text</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer p-0 border-none" />
                    <span className="text-[10px] font-mono uppercase">{textColor}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 block">Border</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={borderColor} onChange={(e) => setBorderColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer p-0 border-none" />
                    <span className="text-[10px] font-mono uppercase">{borderColor}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-6 text-center text-slate-400 text-xs">
        <p>&copy; 2024 DateStamp Pro. Perfect for WeChat, Notion, and Blogs.</p>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
      `}</style>
    </div>
  );
};

export default App;
