
import React from 'react';
import { motion } from 'framer-motion';
import { X, Database, ShieldCheck, Brain } from 'lucide-react';

interface Props {
  onClose: () => void;
}

const AboutModal: React.FC<Props> = ({ onClose }) => {
  React.useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-3xl"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative bg-heart-bg border border-heart-border rounded-[2.5rem] md:rounded-[3.5rem] w-full max-w-3xl shadow-[0_50px_100px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="p-6 md:p-10 border-b border-heart-border flex items-center justify-between bg-heart-text-primary/[0.02]">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-500 rounded-xl md:rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-blue-500/20">
              <ShieldCheck size={20} className="md:w-6 md:h-6" strokeWidth={2.5} />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-display font-black text-heart-text-primary tracking-tight leading-none">Clinical Methodology</h2>
              <p className="text-[9px] md:text-[10px] font-sans text-heart-text-tertiary tracking-[0.2em] uppercase mt-1.5 font-bold">Research Standard: Cardiac Wellness</p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 rounded-full hover:bg-heart-text-primary/10 text-heart-text-tertiary hover:text-heart-text-primary transition-all haptic-touch">
            <X size={24} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 md:space-y-12">
          {/* Architecture Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <section className="space-y-4 p-6 md:p-8 bg-blue-500/[0.03] rounded-[2rem] md:rounded-[2.5rem] border border-blue-500/10 text-left">
              <div className="flex items-center gap-3 mb-4">
                <Database size={18} className="text-blue-500" />
                <h3 className="text-xs font-black text-heart-text-tertiary uppercase tracking-widest leading-none">Research Model</h3>
              </div>
              <p className="text-[13px] md:text-[14px] text-heart-text-secondary leading-relaxed font-medium">
                Our analysis utilizes established <span className="text-heart-text-primary font-bold">clinical research frameworks</span> to assess multiple health markers simultaneously. These variables help determine cumulative risk patterns over a ten-year horizon.
              </p>
            </section>

            <section className="space-y-4 p-6 md:p-8 bg-indigo-500/[0.03] rounded-[2rem] md:rounded-[2.5rem] border border-indigo-500/10 text-left">
              <div className="flex items-center gap-3 mb-4">
                <Brain size={18} className="text-indigo-500" />
                <h3 className="text-xs font-black text-heart-text-tertiary uppercase tracking-widest leading-none">Clinical Context</h3>
              </div>
              <p className="text-[13px] md:text-[14px] text-heart-text-secondary leading-relaxed font-medium">
                Metrics are mapped against <span className="text-heart-text-primary font-bold">large-scale clinical datasets</span> to provide personal context. This ensures that environmental and lifestyle factors are considered as heavily as basic vitals.
              </p>
            </section>
          </div>

          {/* Deep Dive */}
          <section className="space-y-6 text-left">
             <div className="flex items-center gap-3">
                <ShieldCheck size={16} className="text-emerald-500" />
                <h3 className="text-[11px] font-black text-heart-text-tertiary uppercase tracking-[0.4em]">Health Standards</h3>
             </div>
             <div className="p-6 md:p-8 apple-card space-y-4">
                <p className="text-sm font-medium text-heart-text-secondary leading-relaxed">
                  HeartGrade is built to offer the highest standard of <span className="text-heart-text-primary">heart health insight</span>. Our platform bridges technical clinical data with accessible wellness tracking for professional-grade assessment.
                </p>
                <div className="pt-2 md:pt-4 flex flex-wrap gap-2 md:gap-3">
                   <div className="px-5 py-2 bg-heart-text-primary/[0.03] rounded-full border border-heart-border">
                      <span className="text-[10px] font-bold text-heart-text-secondary uppercase tracking-[0.2em]">Verified Data Models</span>
                   </div>
                   <div className="px-5 py-2 bg-heart-text-primary/[0.03] rounded-full border border-heart-border">
                      <span className="text-[10px] font-bold text-heart-text-secondary uppercase tracking-[0.2em]">Clinical Precision</span>
                   </div>
                </div>
             </div>
          </section>
        </div>

        <div className="p-6 md:p-10 bg-black/[0.02] border-t border-heart-border flex gap-4">
          <button 
            onClick={onClose}
            className="flex-1 bg-heart-text-primary text-heart-bg font-display font-black text-lg py-5 md:py-6 rounded-[2rem] haptic-touch shadow-xl transition-all duration-500 flex items-center justify-center gap-3 group"
          >
            DISMISS
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default AboutModal;
