'use client';

import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, MessageSquare, User, IndianRupee, Hash } from 'lucide-react';

export const DonationForm = () => {
  const [donorName, setDonorName] = useState('');
  const [amount, setAmount] = useState('');
  const [txnId, setTxnId] = useState('');
  const [message, setMessage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const wordsArray = message.trim().split(/\s+/).filter(Boolean);
  const wordCount = message.trim() === '' ? 0 : wordsArray.length;
  const maxWords = 500;
  const isOverWordLimit = wordCount > maxWords;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!message.trim()) {
      setError('Please write a message to submit.');
      return;
    }

    if (isOverWordLimit) {
      setError(`Your message exceeds the maximum allowed limit of ${maxWords} words.`);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ donorName, amount, txnId, message }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit message.');
      }

      setSuccess(true);
      setMessage('');
      setAmount('');
      setTxnId('');
      setDonorName('');
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-indigo-400" /> Send Superchat Message
        </h3>
        <span className="text-xs text-slate-400">Step 2: Submit Details</span>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2">
          <CheckCircle className="w-5 h-5 shrink-0 text-emerald-400" />
          <span>Your message & donation details have been submitted to the streamer! 🎉</span>
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
          Your Name / Handle (Optional)
        </label>
        <div className="relative">
          <User className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
          <input
            type="text"
            placeholder="e.g. GamerGuy99 (Default: Anonymous)"
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            className="w-full glass-input rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Donated Amount (₹)
          </label>
          <div className="relative">
            <IndianRupee className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
            <input
              type="number"
              placeholder="100"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full glass-input rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            UPI UTR / Txn ID (Optional)
          </label>
          <div className="relative">
            <Hash className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
            <input
              type="text"
              placeholder="e.g. 402819xxxxxx"
              value={txnId}
              onChange={(e) => setTxnId(e.target.value)}
              className="w-full glass-input rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-1.5">
          <label className="block text-xs font-semibold text-slate-300">
            Superchat Message *
          </label>
          <span className={`text-xs font-mono font-medium ${isOverWordLimit ? 'text-red-400 font-bold' : 'text-slate-400'}`}>
            {wordCount} / {maxWords} words
          </span>
        </div>
        <textarea
          rows={4}
          placeholder="Write your message here... (Max 500 words)"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`w-full glass-input rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none resize-none transition-colors ${
            isOverWordLimit ? 'border-red-500 focus:border-red-500' : ''
          }`}
        />
      </div>

      <button
        type="submit"
        disabled={loading || isOverWordLimit}
        className="mt-2 w-full py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 shadow-lg shadow-indigo-600/30 active:scale-[0.99] transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
      >
        {loading ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Send className="w-4 h-4" /> Send Message to Streamer
          </>
        )}
      </button>
      
         <p className="text-[11px] text-slate-500 text-center leading-relaxed">
            Please note : Donations are non-refundable. Thank you for your understanding and support.
           </p>
      
    </form>
  );
};
