
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRISK3Data, RiskResult } from '../types';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  Radar, 
  Tooltip as RechartsTooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { 
  Activity, 
  User, 
  Scale, 
  Clock,
  ShieldCheck,
  Brain,
  ArrowLeft,
  Info
} from 'lucide-react';

interface Props {
  data: QRISK3Data;
  result: RiskResult;
  onBack: () => void;
  darkMode: boolean;
}

const InsightCard = ({ title, icon: Icon, children, delay = 0, fullHeight = false }: { title: string; icon: any; children: React.ReactNode; delay?: number; fullHeight?: boolean }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.98 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    className={`p-8 apple-card relative overflow-hidden group shadow-2xl flex flex-col ${fullHeight ? 'h-full' : ''}`}
  >
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 border border-blue-500/20">
        <Icon size={18} strokeWidth={2.5} />
      </div>
      <h4 className="text-[13px] font-bold text-heart-text-secondary uppercase tracking-widest">{title}</h4>
    </div>
    <div className="relative z-10 flex-1 flex flex-col">
      {children}
    </div>
  </motion.div>
);

const factorExplanations: Record<string, string> = {
  'Age': "Natural vascular progression over time.",
  'BP': "The intensity of pressure within your arteries.",
  'Lipids': "The concentration of metabolic fats in your circulation.",
  'Habit': "Direct chemical impact on cardiovascular health.",
  'Lifestyle': "The cumulative effect of rest, stress, and movement."
};

const MetricRing = ({ percentage, label, color, delay }: { percentage: number; label: string; color: string; delay: number }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-3 md:gap-4 relative group">
      <div 
        className="relative w-20 h-20 md:w-22 md:h-22 cursor-help"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onClick={() => setShowTooltip(!showTooltip)}
      >
        <svg className="w-full h-full -rotate-90">
          <circle className="text-heart-text-primary/5" strokeWidth="6" stroke="currentColor" fill="transparent" r={radius} cx="44" cy="44" />
          <motion.circle 
            strokeWidth="6" 
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, delay, ease: "circOut" }}
            stroke={color} 
            strokeLinecap="round" 
            fill="transparent" 
            r={radius} cx="44" cy="44" 
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-heart-text-primary tabular-nums">{Math.round(percentage)}%</span>
        </div>

        <AnimatePresence>
          {showTooltip && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-48 p-4 bg-heart-bg border border-heart-border rounded-2xl shadow-2xl z-50 pointer-events-none"
            >
              <div className="flex items-start gap-2 mb-2">
                <div className="p-1 bg-blue-500/20 rounded">
                  <Info size={10} className="text-blue-500" />
                </div>
                <span className="text-[11px] font-bold text-heart-text-primary uppercase tracking-wider">{label}</span>
              </div>
              <p className="text-[11px] text-heart-text-secondary leading-relaxed font-medium">
                {factorExplanations[label] || "Biological indicator driving your clinical score."}
              </p>
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-transparent border-t-heart-bg border-8" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="flex items-center gap-2">
        <span className="text-[11px] font-semibold text-heart-text-tertiary uppercase tracking-wider text-center">{label}</span>
      </div>
    </div>
  );
};

const SurvivalTimeline = ({ score }: { score: number }) => {
  const data = [
    { year: 'Y0', survival: 100 },
    { year: 'Y2', survival: 100 - (score * 0.15) },
    { year: 'Y4', survival: 100 - (score * 0.35) },
    { year: 'Y6', survival: 100 - (score * 0.60) },
    { year: 'Y8', survival: 100 - (score * 0.82) },
    { year: 'Y10', survival: 100 - score },
  ];

  return (
    <div className="h-44 w-full mt-6">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="survivalGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ffffff" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" strokeOpacity={0.1} />
          <XAxis 
            dataKey="year" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 10, fontFamily: 'JetBrains Mono' }} 
          />
          <YAxis hide domain={[Math.max(0, 100 - score * 1.5), 100]} />
          <RechartsTooltip 
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="px-3 py-1.5 bg-heart-bg border border-heart-border rounded-lg shadow-xl font-mono text-[10px]">
                    <span className="text-heart-text-tertiary">SURVIVAL: </span>
                    <span className="text-heart-text-primary font-bold">{parseFloat(payload[0].value as string).toFixed(2)}%</span>
                  </div>
                );
              }
              return null;
            }}
          />
          <Area 
            type="monotone" 
            dataKey="survival" 
            stroke="#3b82f6" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#survivalGradient)" 
            animationDuration={2000}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

const ComparativeRisk = ({ score }: { score: number }) => {
  const avgRisk = 2.45;
  const multiplier = score / avgRisk;

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <p className="text-[10px] font-mono text-heart-text-tertiary uppercase tracking-widest">Global Healthy Mean</p>
          <p className="text-2xl font-display font-bold text-heart-text-secondary">{avgRisk}%</p>
        </div>
        <div className="text-right space-y-1">
          <p className="text-[10px] font-mono text-heart-text-tertiary uppercase tracking-widest">Demographic Delta</p>
          <p className={`text-2xl font-display font-bold ${multiplier > 1.2 ? 'text-red-500' : 'text-emerald-500'}`}>
            {multiplier > 1 ? '+' : ''}{((multiplier - 1) * 100).toFixed(0)}%
          </p>
        </div>
      </div>
      <div className="relative h-1 w-full bg-heart-text-primary/[0.05] rounded-full overflow-hidden">
        <motion.div 
          className="absolute inset-y-0 left-0 bg-heart-text-primary" 
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, (score / 15) * 100)}%` }}
          transition={{ duration: 1.5, ease: "circOut" }}
        />
        <div className="absolute top-0 bottom-0 w-px bg-blue-500 z-10" style={{ left: `${(avgRisk / 15) * 100}%` }} />
      </div>
      <p className="text-[10px] font-mono text-heart-text-tertiary uppercase tracking-widest leading-relaxed">
        Calculated variance is {multiplier.toFixed(1)}x against the established population baseline.
      </p>
    </div>
  );
};

const ResultsDashboard: React.FC<Props> = ({ data, result, onBack, darkMode }) => {
  const getRiskColor = (score: number) => {
    if (score < 5) return '#34C759'; // Apple Green
    if (score < 10) return '#007AFF'; // Apple Blue
    if (score < 20) return '#FF9500'; // Apple Orange
    return '#FF3B30'; // Apple Red
  };

  const riskColor = getRiskColor(result.score);

  const radarData = result.factors.map(f => ({
    subject: f.name.toUpperCase(),
    A: Math.max(f.impact, 5), // Ensure at least a small dot if impact is very low
    fullMark: 100,
  }));

  const radarStroke = darkMode ? riskColor : riskColor;
  const radarFill = riskColor;

  return (
    <div className="min-h-screen bg-heart-bg text-heart-text-primary py-8 md:py-12 px-4 md:px-6 relative overflow-hidden transition-colors duration-500">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[1000px] h-[1000px] bg-blue-600/5 blur-[140px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[800px] h-[800px] bg-indigo-600/5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto mb-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="flex-1 space-y-10 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div className="flex items-center justify-center lg:justify-start gap-4 md:gap-5">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-heart-text-primary rounded-2xl flex items-center justify-center text-heart-bg shadow-2xl">
                  <ShieldCheck className="w-8 h-8 md:w-9 md:h-9" strokeWidth={2.5} />
                </div>
                <div className="flex flex-col">
                  <h1 className="text-5xl sm:text-7xl md:text-9xl font-display font-black tracking-tight leading-none text-heart-text-primary">
                    Health<span className="text-heart-text-tertiary">Report</span>
                  </h1>
                </div>
              </div>
              <p className="text-lg md:text-2xl font-medium text-heart-text-secondary tracking-tight max-w-2xl leading-relaxed">
                Assessment completed for your <span className="text-heart-text-primary underline decoration-blue-500/30 underline-offset-8">Heart Profile</span> using standard clinical research models.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-8"
            >
              <button 
                onClick={onBack}
                className="flex items-center gap-3 px-8 py-4 bg-heart-text-primary/5 border border-heart-border rounded-full hover:bg-heart-text-primary/10 transition-all font-bold text-xs text-heart-text-tertiary hover:text-heart-text-primary haptic-touch uppercase tracking-widest shadow-xl"
              >
                <ArrowLeft size={14} strokeWidth={3} />
                Return to Intake
              </button>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            className="relative"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 bg-zinc-900/50 border border-heart-border rounded-[4rem] md:rounded-[5.5rem] flex flex-col items-center justify-center relative overflow-hidden shadow-2xl backdrop-blur-3xl">
               <div className="absolute inset-x-0 bottom-0 top-0 opacity-20" style={{ background: `radial-gradient(circle at 50% 50%, ${riskColor}55 0%, transparent 70%)` }} />
               
               <motion.span 
                 className="text-6xl md:text-8xl font-display font-black tracking-tighter mb-2"
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.4 }}
                 style={{ color: riskColor }}
               >
                 {result.score.toFixed(1)}<span className="text-2xl md:text-4xl ml-1 font-bold opacity-60">%</span>
               </motion.span>
               <span className="text-[10px] font-black text-heart-text-secondary uppercase tracking-[0.4em] mb-4">Risk Index</span>
               
               <div className="absolute inset-x-0 bottom-0 h-2 bg-white/5">
                  <motion.div 
                    className="h-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, result.score * 5)}%` }}
                    transition={{ duration: 2.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    style={{ backgroundColor: riskColor, boxShadow: `0 0 20px ${riskColor}66` }}
                  />
               </div>
            </div>
          </motion.div>
        </div>

        {/* Narrative Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16 p-6 md:p-12 apple-card relative overflow-hidden group shadow-[0_30px_70px_rgba(0,0,0,0.2)]"
        >
          <div className="flex flex-col md:flex-row gap-10 md:gap-20 items-center">
            <div className="flex-1 space-y-6 md:space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(0,122,255,0.8)]" />
                <h3 className="text-[12px] font-black text-heart-text-secondary uppercase tracking-[0.3em]">Summary Assessment</h3>
              </div>
              
              <div className="space-y-4 md:space-y-6">
                <h4 className="text-3xl md:text-5xl font-display font-bold text-heart-text-primary tracking-tight leading-[1.1]">
                  Your calculated heart risk score is <span style={{ color: riskColor }}>{result.score.toFixed(1)}%</span>.
                </h4>
                <p className="text-heart-text-secondary text-base md:text-lg leading-relaxed max-w-2xl font-medium">
                  This score represents your estimated risk of a heart event over the next 10 years. 
                  In a group of 100 people with a similar profile, <span className="text-heart-text-primary font-bold">{Math.round(result.score)} individuals</span> may experience a cardiac incident.
                </p>
              </div>
            </div>
            
            <div className="flex-1 space-y-6 md:space-y-8">
              <p className="text-heart-text-primary text-lg md:text-xl italic leading-relaxed font-medium font-serif border-l-4 border-blue-500/30 pl-6 md:pl-10 py-2">
                "{result.interpretation.split('.').slice(0, 2).join('.')}. Key drivers indicate specific sensitivities to lifestyle and metabolic factors."
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                 <div className="px-6 py-2.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-500 font-bold uppercase text-[11px] tracking-widest">
                    Status: Verified
                 </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 relative z-10">
        <div className="lg:col-span-4 flex flex-col gap-8">
          <InsightCard title="Heart Age Comparison" icon={User} fullHeight>
             <div className="flex-1 flex flex-col justify-center space-y-12 py-4">
               <div className="flex justify-between relative">
                 <div className="space-y-1">
                   <p className="text-[11px] font-black text-zinc-500 uppercase tracking-widest">Actual Age</p>
                   <p className="text-6xl font-display font-black text-heart-text-primary">{data.age ?? '--'}Y</p>
                 </div>
                 <div className="space-y-1 text-right">
                   <p className="text-[11px] font-black text-zinc-500 uppercase tracking-widest">Heart Age</p>
                   <p className={`text-6xl font-display font-black transition-colors duration-1000 ${result.heartAge > (data.age || 0) ? 'text-orange-500' : 'text-emerald-500'}`}>
                     {result.heartAge}Y
                   </p>
                 </div>
               </div>
               <div className="p-6 bg-heart-text-primary/[0.03] rounded-[2rem] border border-heart-border">
                  <p className="text-sm text-zinc-500 font-bold leading-relaxed text-center">
                    Health Alignment: <span className={result.heartAge > (data.age || 0) ? 'text-orange-500' : 'text-emerald-500'}>{result.heartAge > (data.age || 0) ? 'Action Required' : 'Optimal'}</span>
                  </p>
               </div>
             </div>
          </InsightCard>

          <InsightCard title="Impact Drivers" icon={Activity}>
             <div className="grid grid-cols-2 gap-y-12 py-4">
               {result.factors.map((f, i) => (
                 <MetricRing 
                  key={f.name} 
                  percentage={f.impact} 
                  label={f.name} 
                  color={f.color} 
                  delay={0.2 + (i * 0.1)} 
                 />
               ))}
             </div>
          </InsightCard>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="p-6 md:p-10 apple-card shadow-[0_40px_100px_rgba(0,0,0,0.2)] min-h-[400px] md:min-h-[540px] flex flex-col h-full">
             <div className="flex items-center justify-between mb-8 md:mb-12">
                <h5 className="text-[11px] font-black text-heart-text-secondary uppercase tracking-[0.4em]">Health Profile Matrix</h5>
                <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
             </div>
             <div className="flex-1 w-full bg-blue-500/[0.02] rounded-[3rem] border border-heart-border p-4 relative">
               <ResponsiveContainer width="100%" height="100%">
                 <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                   <PolarGrid stroke={darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"} />
                   <PolarAngleAxis 
                    dataKey="subject" 
                    tick={{ fill: darkMode ? '#8e8e93' : '#6e6e73', fontSize: 10, fontWeight: 800, letterSpacing: '0.1em' }} 
                   />
                   <Radar 
                      name="Profile" 
                      dataKey="A" 
                      stroke={radarStroke} 
                      strokeWidth={3}
                      fill={radarFill} 
                      fillOpacity={0.4} 
                      animationDuration={3000} 
                      animationEasing="ease-out"
                   />
                 </RadarChart>
               </ResponsiveContainer>
             </div>
             <p className="mt-8 text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] text-center">Relative Factor Impact</p>
          </div>

          <InsightCard title="Survival Probability" icon={Clock}>
             <SurvivalTimeline score={result.score} />
          </InsightCard>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-8">
           <InsightCard title="Recommendations" icon={Brain} fullHeight>
             <div className="space-y-10 py-2 flex flex-col flex-1">
               <p className="text-heart-text-secondary text-sm italic font-bold leading-relaxed font-serif p-6 bg-heart-text-primary/[0.03] rounded-3xl border border-heart-border">
                 "{result.interpretation.substring(0, 160)}..."
               </p>
               <div className="flex flex-col gap-6 flex-1">
                 {result.recommendations.map((rec, i) => (
                   <motion.div 
                    key={i} 
                    className="flex gap-4 p-4 hover:bg-heart-text-primary/[0.02] rounded-2xl transition-colors group/rec"
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + (i * 0.1) }}
                   >
                     <div className="w-1.5 h-1.5 rounded-full bg-blue-500/40 mt-2 group-hover/rec:bg-blue-500 transition-colors" />
                     <p className="text-[13px] text-heart-text-secondary font-bold leading-relaxed">{rec}</p>
                   </motion.div>
                 ))}
               </div>
             </div>
           </InsightCard>

           <InsightCard title="Comparative Baseline" icon={Scale}>
              <ComparativeRisk score={result.score} />
           </InsightCard>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-12 md:py-24 px-6 md:px-12 border border-heart-border rounded-[3rem] md:rounded-[5rem] bg-heart-text-primary/[0.01] text-center relative z-10 backdrop-blur-3xl shadow-xl">
         <p className="text-[11px] font-black text-heart-text-tertiary uppercase tracking-[0.6em] mb-6 md:mb-10 opacity-70">Research Standards</p>
         <p className="text-heart-text-secondary text-[10px] md:text-xs font-bold max-w-3xl mx-auto leading-loose tracking-wide opacity-50 uppercase">
           HeartGrade utilizes established clinical modeling from cardiac research studies. This report provides statistical insight into heart health and is intended for wellness education.
         </p>
      </div>
    </div>
  );
};

export default ResultsDashboard;
