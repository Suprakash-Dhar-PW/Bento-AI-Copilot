import React, { useState, useEffect } from 'react';
import { Trophy, ShieldAlert, ChevronRight, Lightbulb, Newspaper, TrendingUp, History, BrainCircuit, Activity, Users } from 'lucide-react';
import { cn } from '../utils/cn';

function AnimatedProgress({ value }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setWidth(Math.min(100, Math.max(0, value || 0))), 50);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className="w-full bg-slate-800/50 rounded-full h-2 overflow-hidden border border-white/5">
      <div 
        className="bg-gradient-to-r from-accent to-accent-blue h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
        style={{ width: `${width}%` }}
      />
    </div>
  );
}

export function OpportunityCard({ opp }) {
  const [expanded, setExpanded] = useState(false);

  // Fallback defaults for missing fields
  const sport = opp.sport || 'Sports';
  const tournament = opp.tournament || 'TBA';
  const match = opp.match || 'TBA';
  const score = Math.round(opp.score || 0);
  const confidence = Math.round(opp.confidence || 0);

  return (
    <div className="premium-card p-6 flex flex-col space-y-5 hover:border-accent/30 transition-all duration-300 group">
      
      {/* Header (Sport, Tournament, Match) */}
      <div className="flex justify-between items-start">
        <div className="flex flex-col space-y-1.5">
          <span className="inline-flex items-center px-2.5 py-1 w-max rounded-md bg-white/5 border border-white/10 text-xs font-medium text-slate-300 uppercase tracking-wider">
            <Trophy className="w-3 h-3 mr-1.5 text-accent-blue" />
            {sport}
          </span>
          <div className="text-xs text-slate-400 font-medium">
            {tournament} <span className="mx-1 text-slate-600">•</span> {match}
          </div>
        </div>
        
        {/* Score Badge */}
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-black/40 border border-white/10 shadow-inner group-hover:border-accent/50 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all">
            <span className="text-xl font-bold text-white">{score}</span>
          </div>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Score</span>
        </div>
      </div>

      {/* Question */}
      <h3 className="text-lg font-bold text-white leading-tight">
        {opp.question}
      </h3>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-2 gap-3 bg-black/20 p-3 rounded-xl border border-white/5">
        
        {/* Confidence */}
        <div className="space-y-1">
          <span className="text-xs text-slate-500 uppercase tracking-wider block">Confidence</span>
          <div className="flex items-center space-x-2">
            <span className="text-sm font-bold text-white">{confidence}%</span>
            <div className="flex-1 bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-accent to-accent-blue h-full rounded-full" 
                style={{ width: `${Math.min(100, Math.max(0, confidence))}%` }}
              />
            </div>
          </div>
        </div>

        {/* Risk */}
        <div className="space-y-1">
          <span className="text-xs text-slate-500 uppercase tracking-wider block">Risk Level</span>
          <div className="flex items-center">
            <ShieldAlert className={cn(
              "w-3.5 h-3.5 mr-1.5",
              opp.risk?.toLowerCase().includes('low') ? "text-emerald-400" :
              opp.risk?.toLowerCase().includes('high') ? "text-rose-400" :
              "text-amber-400"
            )} />
            <span className={cn(
              "text-sm font-bold",
              opp.risk?.toLowerCase().includes('low') ? "text-emerald-400" :
              opp.risk?.toLowerCase().includes('high') ? "text-rose-400" :
              "text-amber-400"
            )}>
              {opp.risk || 'Medium'}
            </span>
          </div>
        </div>

        {/* Expected Value */}
        <div className="space-y-1 col-span-2 pt-1 border-t border-white/5">
          <span className="text-xs text-slate-500 uppercase tracking-wider block">Expected Value</span>
          <span className="text-sm font-medium text-slate-300">
            {opp.expectedValue || 'N/A'}
          </span>
        </div>
      </div>

      {/* Recommendation Action */}
      <div className="bg-accent/10 border border-accent/20 rounded-lg p-3 text-center">
        <span className="text-xs text-accent-blue uppercase tracking-wider font-semibold block mb-1">AI Verdict</span>
        <span className="text-base font-bold text-white tracking-tight">
          {opp.recommendation}
        </span>
      </div>

      {/* Expandable AI Explanation Panel */}
      <div>
        <button 
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          aria-label={expanded ? "Hide AI Reasoning" : "Show AI Reasoning"}
          className="flex items-center justify-between w-full text-left text-sm text-slate-400 hover:text-white transition-colors p-2 -mx-2 rounded-lg hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-accent/50"
        >
          <span className="flex items-center font-bold text-accent-blue">
            <BrainCircuit className="w-4 h-4 mr-1.5" />
            Why this recommendation?
          </span>
          <ChevronRight className={cn("w-4 h-4 transition-transform text-accent-blue", expanded && "rotate-90")} />
        </button>
        
        {expanded && (
          <div className="pt-4 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
            
            {/* AI Reasoning & Summary */}
            <div className="bg-black/30 rounded-lg p-4 border border-accent-blue/20 shadow-inner">
              <h4 className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-accent-blue mb-3">
                <span className="flex items-center"><Lightbulb className="w-3.5 h-3.5 mr-1.5" /> AI Reasoning</span>
                <span className="text-white bg-accent-blue/20 px-2 py-0.5 rounded text-[10px]">Score: {score}</span>
              </h4>
              
              <div className="mb-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-slate-400 font-medium">Confidence Level</span>
                  <span className="text-xs font-bold text-accent-blue">{confidence}%</span>
                </div>
                <AnimatedProgress value={confidence} />
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mb-3">
                {opp.summary}
              </p>
              {opp.reasons && opp.reasons.length > 0 && (
                <ul className="text-sm text-slate-400 space-y-1.5 list-disc list-inside">
                  {opp.reasons.map((reason, idx) => (
                    <li key={idx} className="leading-snug">{reason}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Structured Research Data Grid */}
            <div className="grid grid-cols-1 gap-3">
              
              {/* Latest News */}
              {opp.research?.latestNews && opp.research.latestNews.length > 0 && (
                <div className="bg-white/5 rounded-lg p-3 border border-white/5 hover:border-white/10 transition-colors">
                  <h4 className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    <Newspaper className="w-3.5 h-3.5 mr-1.5" />
                    Latest News
                  </h4>
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    {opp.research.latestNews.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="truncate" title={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Recent Form / Statistics */}
              {opp.research?.recentStatistics && opp.research.recentStatistics.length > 0 && (
                <div className="bg-white/5 rounded-lg p-3 border border-white/5 hover:border-white/10 transition-colors">
                  <h4 className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    <TrendingUp className="w-3.5 h-3.5 mr-1.5" />
                    Recent Form & Stats
                  </h4>
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    {opp.research.recentStatistics.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="truncate" title={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Historical Data */}
              {opp.research?.historicalPerformance && opp.research.historicalPerformance.length > 0 && (
                <div className="bg-white/5 rounded-lg p-3 border border-white/5 hover:border-white/10 transition-colors">
                  <h4 className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    <History className="w-3.5 h-3.5 mr-1.5" />
                    Historical Trends
                  </h4>
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    {opp.research.historicalPerformance.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="truncate" title={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Social Sentiment */}
              {opp.research?.socialSentiment && (
                <div className="bg-white/5 rounded-lg p-3 border border-white/5 hover:border-white/10 transition-colors">
                  <h4 className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    <Users className="w-3.5 h-3.5 mr-1.5" />
                    Social Sentiment
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {opp.research.socialSentiment}
                  </p>
                </div>
              )}

              {/* Expert Opinions */}
              {opp.research?.expertOpinions && opp.research.expertOpinions.length > 0 && (
                <div className="bg-white/5 rounded-lg p-3 border border-white/5 hover:border-white/10 transition-colors">
                  <h4 className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    <Activity className="w-3.5 h-3.5 mr-1.5" />
                    Expert Opinions
                  </h4>
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    {opp.research.expertOpinions.slice(0, 2).map((item, idx) => (
                      <li key={idx} className="truncate" title={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          </div>
        )}
      </div>

    </div>
  );
}
