import React, { useState, useEffect } from 'react';
import { GlassCard } from '../components/GlassCard';
import { Wallet, PieChart, Activity } from 'lucide-react';

export function Portfolio() {
  const [investedAssets, setInvestedAssets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Web3 Wallet integration not yet implemented.
    // Default to an empty, disconnected state.
    setInvestedAssets([]);
    setLoading(false);
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h1 className="text-3xl font-bold text-white mb-6">Your Portfolio</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-1 bg-gradient-to-br from-accent/20 to-purple-500/20 border-accent/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Wallet className="w-32 h-32" />
          </div>
          <div className="relative z-10">
            <h2 className="text-lg font-medium text-slate-300 mb-2">Total Balance</h2>
            <div className="text-4xl font-bold text-white mb-4">$0.00</div>
            <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-slate-500/20 text-slate-400 text-sm font-medium">
              <span>Connect wallet to view balance</span>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-slate-200">Asset Allocation</h3>
            <PieChart className="w-5 h-5 text-slate-400" />
          </div>
          <div className="space-y-4">
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <Activity className="w-6 h-6 animate-spin text-accent" />
              </div>
            ) : investedAssets.length === 0 ? (
              <div className="text-center text-slate-500 py-8">
                Connect your Web3 wallet to view active investments.
              </div>
            ) : (
              investedAssets.map((asset) => (
                <div key={asset.name} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="flex flex-col flex-1 min-w-0 mr-4">
                    <span className="text-white font-medium truncate" title={asset.name}>{asset.name}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-accent-blue">{asset.sport}</span>
                      <span className="text-sm text-slate-400">{asset.balance}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6 flex-shrink-0">
                    <span className="text-slate-300 text-sm w-12 text-right">{asset.allocation}</span>
                    <span className="text-white font-medium w-24 text-right">{asset.value}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
