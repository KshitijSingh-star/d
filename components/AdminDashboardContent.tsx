'use client';

import React, { useState, useEffect } from 'react';
import { GlassCard } from '@/components/GlassCard';
import { Donation } from '@/lib/store';
import { 
  IndianRupee, 
  MessageSquare, 
  TrendingUp, 
  Clock, 
  RefreshCw, 
  Search,
  ShieldCheck
} from 'lucide-react';

export const AdminDashboardContent = () => {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterText, setFilterText] = useState('');

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const donRes = await fetch('/api/donations');
      const donData = await donRes.json();

      if (donData.success) setDonations(donData.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const totalAmount = donations.reduce((sum, d) => sum + (Number(d.amount) || 0), 0);
  const totalMessages = donations.length;
  const latestDonation = donations[0];

  const filteredDonations = donations.filter(d => 
    d.donorName.toLowerCase().includes(filterText.toLowerCase()) ||
    d.message.toLowerCase().includes(filterText.toLowerCase()) ||
    (d.txnId && d.txnId.toLowerCase().includes(filterText.toLowerCase()))
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-indigo-400" /> Streamer Control Center
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time donation feed and analytics
          </p>
        </div>

        <button 
          onClick={fetchDashboardData}
          className="flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-xl glass-panel text-slate-300 hover:text-white hover:border-indigo-500/50 transition self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh Data
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <IndianRupee className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">Total Raised</span>
            <h4 className="text-2xl font-black text-white">₹{totalAmount.toLocaleString('en-IN')}</h4>
          </div>
        </GlassCard>

        <GlassCard className="p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">Total Messages</span>
            <h4 className="text-2xl font-black text-white">{totalMessages}</h4>
          </div>
        </GlassCard>

        <GlassCard className="p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">Latest Amount</span>
            <h4 className="text-2xl font-black text-white">
              {latestDonation?.amount ? `₹${latestDonation.amount}` : 'N/A'}
            </h4>
          </div>
        </GlassCard>

        <GlassCard className="p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium">Latest Supporter</span>
            <h4 className="text-base font-bold text-white truncate max-w-[130px]">
              {latestDonation?.donorName || 'None'}
            </h4>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-indigo-400" /> Received Donations & Messages
          </h3>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
            <input 
              type="text"
              placeholder="Filter by name, message, ID..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              className="w-full glass-input rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 font-semibold uppercase tracking-wider border-b border-white/10">
              <tr>
                <th className="px-4 py-3">Donor Name</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Message</th>
                <th className="px-4 py-3">Date / Time</th>
                <th className="px-4 py-3">Txn / UTR ID</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredDonations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    No donations or messages match your query.
                  </td>
                </tr>
              ) : (
                filteredDonations.map((item) => (
                  <tr key={item.id} className="hover:bg-white/[0.02] transition">
                    <td className="px-4 py-3.5 font-semibold text-white">
                      {item.donorName}
                    </td>
                    <td className="px-4 py-3.5 font-bold text-emerald-400">
                      {item.amount ? `₹${item.amount}` : '—'}
                    </td>
                    <td className="px-4 py-3.5 max-w-xs break-words text-slate-200">
                      {item.message}
                    </td>
                    <td className="px-4 py-3.5 text-slate-400 font-mono text-[11px]">
                      {new Date(item.timestamp).toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5 text-slate-400 font-mono text-[11px]">
                      {item.txnId || '—'}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                        item.status === 'Verified' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
};
