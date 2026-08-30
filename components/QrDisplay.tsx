'use client';

import React, { useState } from 'react';
import { QrCode, Sparkles, CheckCircle2, Copy } from 'lucide-react';
import { STREAMER_CONFIG } from '@/lib/config';

export const QrDisplay: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const qrImage = STREAMER_CONFIG.qrCodeImage;

  const copyUpiId = () => {
    navigator.clipboard.writeText(STREAMER_CONFIG.upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col items-center text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-4">
        <Sparkles className="w-3.5 h-3.5" /> Direct Instant UPI Payment
      </div>

      <div className="relative group my-2">
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-40 blur-lg group-hover:opacity-75 transition duration-500"></div>
        <div className="relative p-4 rounded-2xl bg-slate-950/80 border border-white/10 backdrop-blur-xl flex flex-col items-center">
          <img 
            src={qrImage} 
            alt="UPI Donation QR Code" 
            className="w-56 h-56 sm:w-64 sm:h-64 object-contain rounded-xl border border-white/5 bg-white p-2"
          />
          <div className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-400">
            <QrCode className="w-4 h-4 text-indigo-400" /> Scan with GPay, PhonePe, Paytm or BHIM
          </div>
        </div>
      </div>

      <div className="mt-4 w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs">
        <span className="text-slate-400">UPI ID: <span className="text-slate-200 font-mono font-semibold">{STREAMER_CONFIG.upiId}</span></span>
        <button 
          onClick={copyUpiId}
          className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-medium transition"
        >
          {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 w-full mt-5 pt-4 border-t border-white/10 text-left">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase font-bold text-indigo-400">Step 1</span>
          <span className="text-xs text-slate-300 font-medium">Scan QR Code</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase font-bold text-purple-400">Step 2</span>
          <span className="text-xs text-slate-300 font-medium">Pay via UPI App</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase font-bold text-pink-400">Step 3</span>
          <span className="text-xs text-slate-300 font-medium">Submit Message</span>
        </div>
      </div>
    </div>
  );
};
