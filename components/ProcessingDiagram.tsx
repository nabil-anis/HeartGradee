import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Brain, Cpu, Database, Activity } from 'lucide-react';

const steps = [
  { id: 'biometric', label: 'Biometric Assessment', sub: 'Baseline Normalization', icon: Database },
  { id: 'clinical', label: 'Clinical Correlation', sub: 'Variable Weighting', icon: Activity },
  { id: 'synthesis', label: 'Risk Synthesis', sub: 'Pattern Recognition', icon: Brain },
  { id: 'validation', label: 'Audit & Validation', sub: 'Final Verification', icon: ShieldCheck },
];

const ProcessingDiagram: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      className="w-full max-w-2xl mx-auto p-6 md:p-12 relative overflow-hidden apple-card min-h-[500px] md:min-h-[600px] flex flex-col shadow-2xl"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative z-10 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-center justify-between mb-16 border-b border-heart-border pb-8">
          <div className="flex flex-col gap-1">
             <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(0,122,255,1)]" />
               <h2 className="text-[12px] font-bold text-zinc-500 uppercase tracking-widest">Health Analysis</h2>
             </div>
            <span className="text-xl font-bold text-heart-text-primary tracking-tight">Risk Assessment Model</span>
          </div>
          <div className="p-3 bg-heart-text-primary/[0.05] rounded-2xl border border-heart-border">
            <Cpu size={24} className="text-zinc-400" />
          </div>
        </div>

        {/* Steps */}
        <div className="flex-1 space-y-10">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;
            
            return (
              <div key={step.id} className="relative flex items-center gap-8">
                <div className="relative z-20">
                  <motion.div 
                    className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all duration-700
                      ${isActive ? 'bg-heart-text-primary border-heart-text-primary shadow-[0_0_30px_rgba(0,122,255,0.2)]' : 
                        isCompleted ? 'bg-blue-500/10 border-blue-500/20' : 'bg-heart-text-primary/[0.05] border-heart-border'}
                    `}
                  >
                    {isCompleted ? (
                      <ShieldCheck size={22} className="text-blue-500" />
                    ) : (
                      <Icon size={22} className={isActive ? 'text-heart-bg' : 'text-zinc-500'} />
                    )}
                  </motion.div>
                </div>

                <div className="flex-1">
                   <motion.div
                    animate={isActive || isCompleted ? { opacity: 1, x: 0 } : { opacity: 0.3, x: 0 }}
                  >
                    <h3 className={`text-lg font-bold tracking-tight transition-colors duration-700
                      ${isActive ? 'text-heart-text-primary' : isCompleted ? 'text-zinc-400' : 'text-zinc-600'}
                    `}>
                      {step.label}
                    </h3>
                    <p className={`text-sm font-medium transition-colors duration-700
                      ${isActive ? 'text-blue-500' : 'text-zinc-500'}
                    `}>
                      {isActive ? 'Analyzing health profile...' : step.sub}
                    </p>
                  </motion.div>
                </div>

                {isActive && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-1"
                  >
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-blue-500"
                        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
                        transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                      />
                    ))}
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {/* Global Progress */}
        <div className="mt-16 pt-10 border-t border-heart-border">
          <div className="flex items-center justify-between mb-4">
             <span className="text-[12px] font-bold text-zinc-500 uppercase tracking-widest">Appraisal Status</span>
             <span className="text-2xl font-bold text-heart-text-primary tabular-nums">
               {Math.round(((currentStep + 1) / steps.length) * 100)}%
             </span>
          </div>
          
          <div className="h-2 w-full bg-heart-text-primary/[0.05] rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-blue-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              transition={{ type: "spring", damping: 25, stiffness: 40 }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProcessingDiagram;
