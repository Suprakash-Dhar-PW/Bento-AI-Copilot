import React, { useState, useEffect } from 'react';
import { ArrowRight, Activity, Zap, Shield, Sparkles, BarChart3, ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { cn } from '../utils/cn';

function FeatureCard({ icon: Icon, title, description, className, large }) {
  return (
    <div className={cn("premium-card p-8 flex flex-col group", className)}>
      <div className={cn(
        "rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110",
        large ? "w-16 h-16 bg-white/5 border border-white/10" : "w-12 h-12 bg-accent/10 border border-accent/20"
      )}>
        <Icon className={cn(large ? "w-8 h-8 text-white" : "w-6 h-6 text-accent")} />
      </div>
      <h3 className={cn("font-semibold text-slate-100 tracking-tight", large ? "text-2xl mb-3" : "text-xl mb-2")}>
        {title}
      </h3>
      <p className={cn("text-slate-400 leading-relaxed", large ? "text-lg" : "text-base")}>
        {description}
      </p>
    </div>
  );
}

function MarketTickerCard({ question, score, expectedValue, recommendation, isUp }) {
  // Truncate the question to keep the ticker compact
  const shortQuestion = question.length > 25 ? question.substring(0, 25) + "..." : question;
  
  return (
    <div className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 transition-colors cursor-pointer group">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-black/50 border border-white/10 flex items-center justify-center font-bold text-xs text-white">
          AI
        </div>
        <div>
          <h4 className="font-semibold text-slate-200" title={question}>{shortQuestion}</h4>
          <span className="text-xs text-slate-500">{recommendation}</span>
        </div>
      </div>
      <div className="text-right">
        <div className="font-medium text-white group-hover:text-glow transition-all">Score: {Math.round(score)}</div>
        <div className={cn("text-xs font-medium flex items-center justify-end", isUp ? "text-emerald-400" : "text-amber-400")}>
          {isUp ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
          {expectedValue}
        </div>
      </div>
    </div>
  );
}

export function Home() {
  const [opportunities, setOpportunities] = useState([]);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    const fetchLiveMarkets = async () => {
      try {
        const response = await api.get('/opportunities', { retry: 2 });
        setOpportunities(response.data?.data?.slice(0, 4) || []);
        if (response.data?.isScanning !== undefined) {
          setIsScanning(response.data.isScanning);
        }
      } catch (err) {
        console.error('Failed to fetch opportunities for ticker:', err);
      }
    };
    fetchLiveMarkets();
  }, []);

  return (
    <div className="flex flex-col space-y-32 py-10">
      
      {/* Hero Section */}
      <section className="relative text-center space-y-8 pt-20 pb-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300 mb-4 cursor-pointer hover:bg-white/10 transition-colors">
          <Sparkles className="w-4 h-4 text-accent" />
          <span>Introducing Bento Copilot v2.0</span>
          <ChevronRight className="w-4 h-4 opacity-50" />
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white max-w-4xl mx-auto leading-[1.1]">
          Intelligence for your <span className="text-gradient-accent">portfolio.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-medium">
          Navigate markets with unprecedented clarity. Bento AI Copilot delivers real-time insights, beautiful analytics, and predictive modeling for the modern investor.
        </p>
        
        <div className="pt-8 flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Link to="/discover" className="px-8 py-4 rounded-full bg-white text-black font-semibold transition-all hover:scale-105 flex items-center space-x-2 shadow-[0_0_40px_rgba(255,255,255,0.3)]">
            <span>Get Started</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <a href="#features" className="px-8 py-4 rounded-full bg-[var(--color-card-bg)] border border-[var(--color-card-border)] hover:bg-white/5 text-white font-semibold backdrop-blur-md transition-all">
            Explore Features
          </a>
        </div>
      </section>

      {/* Live Markets Preview */}
      <section className="max-w-5xl mx-auto w-full animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200 fill-mode-both">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-slate-200 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-accent" />
            Top AI Discoveries
          </h2>
          <Link to="/discover" className="text-sm text-accent hover:text-accent-blue transition-colors flex items-center">
            View All <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6 premium-card">
          {opportunities.map((opp) => (
            <MarketTickerCard 
              key={opp.id || Math.random().toString()} 
              question={opp.question}
              score={opp.score}
              expectedValue={opp.expectedValue}
              recommendation={opp.recommendation}
              isUp={opp.expectedValue?.toLowerCase().includes('high')}
            />
          ))}
          {opportunities.length === 0 && (
            <div className="col-span-4 text-center text-slate-500 py-4 flex flex-col items-center justify-center">
              {isScanning ? (
                <>
                  <Activity className="w-6 h-6 animate-pulse text-accent mb-2" />
                  <span>Scanner is currently analyzing markets... Please wait.</span>
                </>
              ) : (
                <span>No live market data available yet.</span>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Features (Bento Grid) */}
      <section id="features" className="max-w-6xl mx-auto w-full space-y-12 pb-20">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Everything you need. <br className="hidden md:block" />
            <span className="text-slate-500">Nothing you don't.</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard 
            className="md:col-span-2"
            large
            icon={BarChart3}
            title="Institutional-Grade Analytics"
            description="Deep dive into order books, volume profiles, and historical trends with our ultra-fast proprietary charting engine. See what others miss."
          />
          <FeatureCard 
            className="md:col-span-1"
            icon={Zap}
            title="Lightning Execution"
            description="Execute trades across multiple exchanges with zero latency."
          />
          <FeatureCard 
            className="md:col-span-1"
            icon={Shield}
            title="Bank-Level Security"
            description="Your API keys and data are encrypted with military-grade standards."
          />
          <FeatureCard 
            className="md:col-span-2 bg-gradient-to-br from-[var(--color-card-bg)] to-accent/5 border-accent/20"
            large
            icon={Activity}
            title="Predictive AI Models"
            description="Harness the power of machine learning to predict short-term price action. Our models are trained on petabytes of historical market data."
          />
        </div>
      </section>

    </div>
  );
}
