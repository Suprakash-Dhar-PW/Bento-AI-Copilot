import React, { useState, useEffect } from 'react';
import { Activity, Sparkles, AlertCircle, BarChart2 } from 'lucide-react';
import api from '../api/axios';
import { cn } from '../utils/cn';
import { DynamicLoader } from '../components/DynamicLoader';
import { OpportunityCard } from '../components/OpportunityCard';

export function Discover() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState(null);

  const fetchOpportunities = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/opportunities', { retry: 2 });
      
      const data = response.data?.data || [];
      setOpportunities(data);
      setIsScanning(response.data?.isScanning || false);
    } catch (err) {
      console.error('Failed to fetch opportunities:', err);
      setError('Unable to load opportunities. Please check your connection or try again later.');
    } finally {
      setLoading(false);
    }
  };

  const triggerScan = async () => {
    try {
      setIsScanning(true);
      await api.post('/opportunities/scan');
      // The backend initiates the scan asynchronously. Let the user know.
    } catch (err) {
      console.error('Failed to trigger scan:', err);
      setIsScanning(false);
    }
  };

  useEffect(() => {
    fetchOpportunities();
    
    // Auto-refresh every 5 minutes (300000ms)
    const interval = setInterval(fetchOpportunities, 300000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-12 max-w-7xl mx-auto">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2 flex items-center">
            <Sparkles className="w-8 h-8 mr-3 text-accent" />
            Discover
          </h1>
          <p className="text-slate-400 max-w-2xl">
            Automatically curated and ranked prediction markets. Our AI evaluates confidence, risk, and expected value to find the best opportunities for you.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={fetchOpportunities}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors flex items-center disabled:opacity-50"
          >
            <Activity className={cn("w-4 h-4 mr-2 text-accent", loading && "animate-spin")} />
            Refresh Feed
          </button>
        </div>
      </div>

      {/* Content State */}
      {loading && opportunities.length === 0 ? (
        <div className="py-20">
          <DynamicLoader />
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4 text-center px-4 premium-card border-rose-500/20 bg-rose-500/5 max-w-lg mx-auto">
          <AlertCircle className="w-12 h-12 text-rose-400" />
          <h3 className="text-xl font-bold text-white">Connection Error</h3>
          <p className="text-slate-400">{error}</p>
          <button 
            onClick={fetchOpportunities}
            className="mt-4 px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors font-medium"
          >
            Try Again
          </button>
        </div>
      ) : opportunities.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 space-y-6 premium-card text-center px-4">
          {isScanning ? (
            <>
              <div className="w-16 h-16 mb-4">
                <DynamicLoader />
              </div>
              <h3 className="text-2xl font-bold text-white">Scanning in progress...</h3>
              <p className="text-slate-400 max-w-md">
                The AI scanner is actively analyzing Bento markets. New opportunities will appear here soon.
              </p>
            </>
          ) : (
            <>
              <BarChart2 className="w-12 h-12 text-slate-500 opacity-50 mb-2" />
              <h3 className="text-2xl font-bold text-white">No opportunities available yet.</h3>
              <p className="text-slate-400 max-w-md mb-2">
                The AI scanner is still analyzing Bento markets, or no high-value opportunities match the criteria right now.
              </p>
              <button 
                onClick={triggerScan}
                className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-white rounded-lg transition-colors font-semibold flex items-center shadow-lg shadow-accent/20"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Run Scanner
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {opportunities.map((opp, idx) => (
            <div 
              key={opp.duelId || opp.id || Math.random().toString()} 
              className="animate-in slide-in-from-bottom-4 fade-in fill-mode-both"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <OpportunityCard opp={opp} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
