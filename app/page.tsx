'use client';

import React from 'react';
import { GlassCard } from '@/components/GlassCard';
import { QrDisplay } from '@/components/QrDisplay';
import { DonationForm } from '@/components/DonationForm';
import { STREAMER_CONFIG } from '@/lib/config';
import { Youtube, Sparkles, Heart } from 'lucide-react';

export default function VisitorPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 lg:py-12 flex flex-col items-center">
      <div className="w-full text-center flex flex-col items-center mb-8">
        <div className="relative group mb-3">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-red-500 via-purple-500 to-indigo-500 opacity-75 blur group-hover:opacity-100 transition duration-300"></div>
          <img
            src={STREAMER_CONFIG.channelAvatar}
            alt={STREAMER_CONFIG.channelName}
            className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-slate-900 shadow-2xl"
          />
          <div className="absolute bottom-0 right-0 p-1.5 bg-red-600 rounded-full border-2 border-slate-900 text-white shadow-lg">
            <Youtube className="w-4 h-4" />
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
          {STREAMER_CONFIG.channelName}
          <Sparkles className="w-5 h-5 text-yellow-400 fill-yellow-400" />
        </h2>
        <p className="text-sm text-slate-400 mt-1 max-w-md">
          Support the stream directly via UPI. Your custom superchat messages will appear on the streamer's dashboard!
        </p>
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <GlassCard glow="cyan" className="lg:col-span-5 flex flex-col justify-center">
          <QrDisplay />
        </GlassCard>

        <GlassCard glow="purple" className="lg:col-span-7">
          <DonationForm />
        </GlassCard>
      </div>

      <div className="mt-10 flex items-center justify-center gap-2 text-xs text-slate-400 glass-panel px-4 py-2 rounded-full border border-white/5">
        <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500 animate-pulse" />
        <p>Thank you for supporting independent content creators!
          Please Note : Donation amount is non refundable. Thank you for your understanding
        </p>
      </div>
    </div>
  );
}
