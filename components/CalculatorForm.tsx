
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { QRISK3Data, SmokingStatus, Ethnicity, AlcoholUsage, StressLevel, SleepQuality } from '../types';

interface Props {
  data: QRISK3Data;
  setData: (data: QRISK3Data) => void;
  onSubmit: () => void;
  isLoading?: boolean;
}

const FIELD_INFO: Record<string, string> = {
  'General': 'General information about yourself to help set a baseline for your health profile.',
  'Age': 'Your current age. This calculator is designed for adults between 25 and 84 years old.',
  'Sex': 'Your biological sex (male or female).',
  'Ethnicity': 'Your ethnic background, which can play a role in heart health patterns.',
  'Travel Statistics': 'Home area profile. This helps account for how your environment might affect health.',
  'History & Vitals': 'Information about your medical history and recent health measurements.',
  'Smoking Habits': 'Whether you currently smoke, used to smoke, or have never smoked.',
  'Diabetes Status': 'Whether you have been diagnosed with Type 1 or Type 2 diabetes.',
  'Prediabetes Risk?': 'When your blood sugar levels are higher than normal, but not yet high enough to be called Type 2 diabetes.',
  'Family Background of CVD?': 'If a close relative (like a parent or sibling) had a heart attack or stroke before age 60.',
  'Heart Rhythm?': 'A condition (like Atrial Fibrillation) that causes an irregular and often abnormally fast heart rate.',
  'Active BP Regulation?': 'If you are currently taking medication prescribed by a doctor to lower your blood pressure.',
  'Joint Inflammation?': 'Conditions like Rheumatoid arthritis that cause pain, swelling, and stiffness in the joints.',
  'Active Depression?': 'If you have been formally diagnosed with depression by a healthcare professional.',
  'Recent Mood Shifts?': 'If you have been experiencing significant changes in mood or have a clinical history of mood disorders.',
  'Long-term Steroids?': 'If you take steroid medication (like prednisolone) on a regular, long-term basis.',
  'Cholesterol Ratio': 'A number calculated by dividing your total cholesterol by your "good" (HDL) cholesterol.',
  'LDL (mmol/L)': 'Often called "bad" cholesterol. High levels can lead to a buildup in your arteries.',
  'Systolic BP (mmHg)': 'The higher number in a blood pressure reading, measuring the pressure when your heart beats.',
  'Body Composition': 'Calculations using your height and weight to see if your weight is in a healthy range.',
  'Height (cm)': 'How tall you are, measured in centimeters.',
  'Weight (kg)': 'How much you weigh, measured in kilograms.',
  'Calculated BMI': 'Your Body Mass Index (BMI), which helps estimate if you are underweight, healthy weight, or overweight.',
  'Lifestyle Modifiers': 'Information about your daily habits, diet, and surroundings.',
  'Alcohol Consumption': 'How often and how much alcohol you typically drink.',
  'Dietary Intake': 'Types of food you eat regularly that can affect your heart health.',
  'Psychological Stress': 'How much mental or emotional pressure you feel in your daily life.',
  'Sleep Hygiene': 'How well you usually sleep and whether you feel rested.',
  'Sedentary Habits?': 'If you spend a lot of time sitting or lying down with very little physical activity.',
  'Systemic SLE?': 'An autoimmune disease (Systemic Lupus Erythematosus) where the body\'s immune system attacks its own tissues.',
  'Metabolic Antipsychotics?': 'Specific class of medications used for mental health conditions that can impact metabolic factors.',
  'Daily Maintenance Meds?': 'Specific class of medications (like certain antipsychotics) that can impact metabolic factors over long-term use.',
  'Frequent Migraines?': 'Recurrent headaches, often accompanied by visual or sensory disturbances.',
  'Erectile Function?': 'Can be a marker of underlying cardiovascular health in men.',
  'Lifecycle Stage (Menopause)?': 'Significant lifecycle hormonal shift that impacts cardiovascular risk in women.',
  'Latter Lifecycle (Menopause)?': 'Significant lifecycle hormonal shift that impacts cardiovascular risk in women.',
  'Diastolic BP (mmHg)': 'The lower number in your blood pressure reading.'
};

const Tooltip = ({ text, isOpen, onClose }: { text: string; isOpen: boolean; onClose: () => void }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);
  
  const content = (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] p-4 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 400 }}
            className="
              relative
              w-full max-w-sm
              p-8 
              bg-heart-bg border border-heart-border rounded-[2.5rem]
              shadow-2xl text-[15px] font-medium leading-relaxed text-heart-text-secondary
              pointer-events-auto
            "
          >
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full" />
                <span className="text-heart-text-primary font-bold uppercase tracking-widest text-[11px]">Definition</span>
              </div>
              <button 
                onClick={onClose} 
                className="p-2 -mr-2 text-heart-text-tertiary hover:text-heart-text-primary transition-colors haptic-touch"
              >
                <X size={20} />
              </button>
            </div>
            <div className="relative z-10 font-sans italic text-heart-text-primary">
              "{text}"
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return createPortal(content, document.body);
};

const SectionGroup = ({ title, children }: { title: string; children?: React.ReactNode }) => {
  const [showInfo, setShowInfo] = useState(false);
  
  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowInfo(true);
  };

  return (
    <div className="mb-8 md:mb-12">
      <div className="flex items-center justify-between mb-4 ml-1">
        <div className="flex items-center gap-3">
          <h3 className="text-[11px] md:text-[14px] font-bold text-heart-text-tertiary uppercase tracking-widest">{title}</h3>
          <button 
            onClick={handleToggle}
            className="w-5 h-5 rounded-full bg-heart-text-primary/[0.05] border border-heart-border flex items-center justify-center text-heart-text-tertiary hover:text-blue-500 hover:border-blue-500/20 transition-all haptic-touch"
            aria-label={`Info about ${title}`}
          >
            <Info size={10} strokeWidth={3} />
          </button>
          <Tooltip text={FIELD_INFO[title] || 'No information available.'} isOpen={showInfo} onClose={() => setShowInfo(false)} />
        </div>
      </div>
      <div className="apple-card overflow-hidden shadow-2xl">
        <div className="divide-y divide-heart-border">
          {children}
        </div>
      </div>
    </div>
  );
};

const Row = ({ label, children, description }: { label: string; children?: React.ReactNode; description?: string }) => {
  const [showInfo, setShowInfo] = useState(false);

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowInfo(true);
  };

  return (
    <div className="px-5 md:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group/row hover:bg-heart-text-primary/[0.01] transition-colors duration-300">
      <div className="flex flex-col">
        <div className="flex items-center gap-2 text-heart-text-primary">
          <span className="text-[16px] md:text-[17px] font-semibold tracking-tight">{label}</span>
          <button 
            onClick={handleToggle}
            className="p-2 -m-2 text-blue-500/60 hover:text-blue-500 transition-all flex items-center justify-center haptic-touch"
            aria-label={`Info about ${label}`}
          >
            <Info size={14} strokeWidth={2.5} />
          </button>
          <Tooltip text={FIELD_INFO[label] || 'No information available.'} isOpen={showInfo} onClose={() => setShowInfo(false)} />
        </div>
        {description && <span className="text-[12px] text-heart-text-secondary font-medium mt-0.5">{description}</span>}
      </div>
      <div className="flex items-center w-full sm:w-auto sm:min-w-[240px]">
        {children}
      </div>
    </div>
  );
};

const AppleToggle = ({ active, onClick, color = 'bg-blue-500' }: { active: boolean; onClick: () => void; color?: string }) => (
  <button 
    onClick={onClick}
    className={`w-[52px] h-[32px] rounded-full relative transition-all duration-400 haptic-touch flex-shrink-0 ${active ? `${color}` : 'bg-heart-text-primary/[0.15]'}`}
  >
    <div className={`absolute top-1 left-1 w-[24px] h-[24px] rounded-full transition-all duration-400 bg-white shadow-md ${active ? 'translate-x-[20px]' : 'translate-x-0'}`} />
  </button>
);

const CalculatorForm: React.FC<Props> = ({ data, setData, onSubmit, isLoading }) => {
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleChange = (field: keyof QRISK3Data, value: any) => {
    setValidationError(null);
    setData({ ...data, [field]: value });
  };

  const handleFormSubmit = () => {
    if (!data.age) {
      setValidationError("Please enter your age to continue.");
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      return;
    }

    if (data.age < 25 || data.age > 84) {
      setValidationError("Age must be between 25 and 84 years.");
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      return;
    }

    onSubmit();
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="mb-10 md:mb-16 text-center space-y-4">
        <h1 className="text-5xl md:text-8xl font-display font-black tracking-tight text-heart-text-primary leading-tight">
          Clinical <span className="text-blue-500 underline decoration-blue-500/20 underline-offset-[10px] md:underline-offset-12">Intake</span>
        </h1>
        <p className="text-heart-text-secondary text-base md:text-lg font-medium tracking-tight px-4">
          Comprehensive Heart Health Assessment
        </p>
      </div>

      <AnimatePresence>
        {validationError && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="mb-12 p-5 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-sm font-bold text-center shadow-lg"
          >
            {validationError}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mb-12 md:mb-16 apple-card p-6 md:p-10 text-heart-text-secondary text-sm md:text-base leading-relaxed bg-blue-500/[0.02]">
        <div className="flex items-center gap-3 mb-4 md:mb-6">
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white">
            <Info size={14} strokeWidth={3} />
          </div>
          <span className="text-[11px] md:text-[12px] font-black text-heart-text-primary uppercase tracking-[0.2em]">Clinical Guidance</span>
        </div>
        <p className="mb-4">
          <strong className="text-heart-text-primary">Medical Context:</strong> This tool utilizes established clinical frameworks to generate a heart health profile. It is designed for wellness education and screening reference.
        </p>
        <p className="text-heart-text-tertiary font-medium">
          Note: This assessment provides statistical trends. For personalized medical advice, please consult your physician.
        </p>
      </div>

      <SectionGroup title="General">
        <Row label="Age" description="Valid Range: 25 - 84">
          <input 
            type="number" min="25" max="84" 
            value={data.age === null ? '' : data.age} 
            onChange={e => handleChange('age', e.target.value === '' ? null : parseInt(e.target.value))} 
            placeholder="45"
            className="apple-input px-4 py-2 w-full text-right font-bold text-heart-text-primary text-base placeholder:opacity-20"
          />
        </Row>
        <Row label="Sex">
          <div className="flex bg-heart-text-primary/[0.05] p-1 rounded-xl w-full border border-heart-border">
            {['male', 'female'].map(s => (
              <button 
                key={s} 
                onClick={() => handleChange('sex', s)} 
                className={`flex-1 py-2 text-xs font-bold uppercase rounded-[10px] transition-all duration-300 ${data.sex === s ? 'bg-heart-text-primary text-heart-bg shadow-lg' : 'text-heart-text-tertiary hover:text-heart-text-secondary'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </Row>
        <Row label="Ethnicity">
          <select 
            value={data.ethnicity} 
            onChange={e => handleChange('ethnicity', e.target.value)} 
            className="apple-input px-4 py-2 w-full text-right font-bold text-sm appearance-none cursor-pointer text-heart-text-primary"
          >
            {Object.values(Ethnicity).map(e => <option key={e} value={e} className="bg-heart-bg text-heart-text-primary">{e}</option>)}
          </select>
        </Row>
        <Row label="Travel Statistics" description="Regional profile (e.g. OX1)">
          <input 
            type="text" 
            value={data.postcode} 
            onChange={e => handleChange('postcode', e.target.value)} 
            placeholder="OX1"
            className="apple-input px-4 py-2 w-full text-right font-bold text-heart-text-primary text-base placeholder:opacity-20"
          />
        </Row>
      </SectionGroup>

      <SectionGroup title="History & Vitals">
        <Row label="Smoking Habits">
           <select 
            value={data.smoking} 
            onChange={e => handleChange('smoking', e.target.value)} 
            className="apple-input px-4 py-2 w-full text-right font-bold text-sm appearance-none cursor-pointer text-heart-text-primary"
          >
            {Object.values(SmokingStatus).map(s => <option key={s} value={s} className="bg-heart-bg text-heart-text-primary">{s}</option>)}
          </select>
        </Row>
        <Row label="Diabetes Status">
          <div className="flex bg-heart-text-primary/[0.05] p-1 rounded-xl w-full border border-heart-border">
            {['none', 'type1', 'type2'].map(d => (
              <button 
                key={d} 
                onClick={() => handleChange('diabetes', d)} 
                className={`flex-1 py-2 text-[10px] font-black uppercase rounded-[10px] transition-all duration-300 ${data.diabetes === d ? 'bg-blue-500 text-white shadow-lg' : 'text-heart-text-tertiary hover:text-heart-text-secondary'}`}
              >
                {d}
              </button>
            ))}
          </div>
        </Row>
        
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-heart-border">
          <Row label="Prediabetes Risk?">
            <AppleToggle active={data.prediabetes} onClick={() => handleChange('prediabetes', !data.prediabetes)} />
          </Row>
          <Row label="Family Background of CVD?">
            <AppleToggle active={data.familyHistory} onClick={() => handleChange('familyHistory', !data.familyHistory)} />
          </Row>
          <Row label="Heart Rhythm?">
            <AppleToggle active={data.af} onClick={() => handleChange('af', !data.af)} color="bg-emerald-500" />
          </Row>
          <Row label="Active BP Regulation?">
            <AppleToggle active={data.bpTreatment} onClick={() => handleChange('bpTreatment', !data.bpTreatment)} color="bg-emerald-500" />
          </Row>
          <Row label="Joint Inflammation?">
            <AppleToggle active={data.ra} onClick={() => handleChange('ra', !data.ra)} color="bg-orange-500" />
          </Row>
          <Row label="Systemic SLE?">
            <AppleToggle active={data.sle} onClick={() => handleChange('sle', !data.sle)} color="bg-orange-500" />
          </Row>
          <Row label="Frequent Migraines?">
            <AppleToggle active={data.migraine} onClick={() => handleChange('migraine', !data.migraine)} color="bg-indigo-500" />
          </Row>
          <Row label="Daily Maintenance Meds?">
            <AppleToggle active={data.antipsychotics} onClick={() => handleChange('antipsychotics', !data.antipsychotics)} color="bg-indigo-500" />
          </Row>
          {data.sex === 'male' ? (
             <Row label="Erectile Function?">
                <AppleToggle active={data.erectileDysfunction} onClick={() => handleChange('erectileDysfunction', !data.erectileDysfunction)} color="bg-rose-500" />
             </Row>
          ) : (
             <Row label="Lifecycle Stage (Menopause)?">
                <AppleToggle active={data.menopause} onClick={() => handleChange('menopause', !data.menopause)} color="bg-rose-500" />
             </Row>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-heart-border pt-2 border-t border-heart-border">
           <Row label="Cholesterol Ratio">
            <input 
              type="number" step="0.1" 
              value={data.cholesterolRatio === null ? '' : data.cholesterolRatio} 
              onChange={e => handleChange('cholesterolRatio', e.target.value === '' ? null : parseFloat(e.target.value))} 
              placeholder="3.5"
              className="apple-input px-4 py-2 w-full text-right font-bold text-heart-text-primary text-base placeholder:opacity-20" 
            />
          </Row>
          <Row label="LDL (mmol/L)">
            <input 
              type="number" step="0.1" 
              value={data.ldlCholesterol === null ? '' : data.ldlCholesterol} 
              onChange={e => handleChange('ldlCholesterol', e.target.value === '' ? null : parseFloat(e.target.value))} 
              placeholder="2.5"
              className="apple-input px-4 py-2 w-full text-right font-bold text-heart-text-primary text-base placeholder:opacity-20" 
            />
          </Row>
          <Row label="Systolic BP (mmHg)">
            <input 
              type="number" 
              value={data.systolicBP === null ? '' : data.systolicBP} 
              onChange={e => handleChange('systolicBP', e.target.value === '' ? null : parseInt(e.target.value))} 
              placeholder="120"
              className="apple-input px-4 py-2 w-full text-right font-bold text-heart-text-primary text-base placeholder:opacity-20" 
            />
          </Row>
          <Row label="Diastolic BP (mmHg)">
            <input 
              type="number" 
              value={data.diastolicBP === null ? '' : data.diastolicBP} 
              onChange={e => handleChange('diastolicBP', e.target.value === '' ? null : parseInt(e.target.value))} 
              placeholder="80"
              className="apple-input px-4 py-2 w-full text-right font-bold text-heart-text-primary text-base placeholder:opacity-20" 
            />
          </Row>
        </div>
      </SectionGroup>

      <SectionGroup title="Body Composition">
        <Row label="Height (cm)">
          <input 
            type="number" 
            value={data.height === null ? '' : data.height} 
            onChange={e => handleChange('height', e.target.value === '' ? null : parseInt(e.target.value))} 
            placeholder="175"
            className="apple-input px-4 py-2 w-full text-right font-bold text-heart-text-primary text-base" 
          />
        </Row>
        <Row label="Weight (kg)">
          <input 
            type="number" 
            value={data.weight === null ? '' : data.weight} 
            onChange={e => handleChange('weight', e.target.value === '' ? null : parseInt(e.target.value))} 
            placeholder="75"
            className="apple-input px-4 py-2 w-full text-right font-bold text-heart-text-primary text-base" 
          />
        </Row>
        <Row label="Calculated BMI">
          <div className="flex flex-col items-end gap-1 px-4">
            <div className="font-black text-heart-text-primary text-xl">
              {data.bmi ? data.bmi.toFixed(1) : '--.-'}
            </div>
          </div>
        </Row>
      </SectionGroup>

      <SectionGroup title="Wellness Modifiers">
        <Row label="Alcohol Consumption">
          <div className="flex bg-heart-text-primary/[0.05] p-1 rounded-xl w-full border border-heart-border">
            {Object.values(AlcoholUsage).map(a => (
              <button 
                key={a} 
                onClick={() => handleChange('alcoholUsage', a)} 
                className={`flex-1 py-1.5 text-[10px] font-black uppercase rounded-[10px] transition-all duration-300 ${data.alcoholUsage === a ? 'bg-heart-text-primary text-heart-bg shadow-lg' : 'text-heart-text-tertiary hover:text-heart-text-secondary'}`}
              >
                {a}
              </button>
            ))}
          </div>
        </Row>
        <Row label="Dietary Intake">
          <div className="grid grid-cols-2 gap-2 w-full">
            {[
              { key: 'highTransfat', label: 'Trans-fats' },
              { key: 'highSaturatedFats', label: 'Sat. Fats' },
              { key: 'highSugar', label: 'Sugars' },
              { key: 'highSodium', label: 'Sodium' },
            ].map(item => (
              <button
                key={item.key}
                onClick={() => handleChange('diet', { ...data.diet, [item.key]: !data.diet[item.key as keyof typeof data.diet] })}
                className={`px-3 py-2 text-[10px] font-black uppercase border rounded-xl transition-all haptic-touch ${data.diet[item.key as keyof typeof data.diet] ? 'bg-blue-500 text-white border-blue-500 shadow-[0_5px_15px_rgba(0,122,255,0.3)]' : 'border-heart-border text-zinc-500 hover:border-zinc-400'}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </Row>
        <Row label="Psychological Stress">
          <div className="flex bg-heart-text-primary/[0.05] p-1 rounded-xl w-full border border-heart-border">
            {Object.values(StressLevel).map(s => (
              <button 
                key={s} 
                onClick={() => handleChange('stressLevel', s)} 
                className={`flex-1 py-1.5 text-[10px] font-black uppercase rounded-[10px] transition-all duration-300 ${data.stressLevel === s ? 'bg-blue-500 text-white shadow-lg' : 'text-heart-text-tertiary hover:text-heart-text-secondary'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </Row>
        <Row label="Sleep Hygiene">
          <div className="flex bg-heart-text-primary/[0.05] p-1 rounded-xl w-full border border-heart-border">
            {Object.values(SleepQuality).map(s => (
              <button 
                key={s} 
                onClick={() => handleChange('sleepQuality', s)} 
                className={`flex-1 py-1.5 text-[10px] font-black uppercase rounded-[10px] transition-all duration-300 ${data.sleepQuality === s ? 'bg-blue-500 text-white shadow-lg' : 'text-heart-text-tertiary hover:text-heart-text-secondary'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </Row>
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-heart-border">
          <Row label="Sedentary Habits?">
            <AppleToggle active={data.sedentaryLifestyle} onClick={() => handleChange('sedentaryLifestyle', !data.sedentaryLifestyle)} />
          </Row>
          <Row label="Recent Mood Shifts?">
            <AppleToggle active={data.depression} onClick={() => handleChange('depression', !data.depression)} color="bg-indigo-500" />
          </Row>
        </div>
      </SectionGroup>

      <div className="pt-16 pb-48">
        <motion.button 
          type="button"
          disabled={isLoading}
          whileHover={!isLoading ? { scale: 1.01 } : {}}
          whileTap={!isLoading ? { scale: 0.96 } : {}}
          onClick={handleFormSubmit}
          className={`w-full py-8 rounded-[2rem] font-display font-black text-2xl tracking-tighter shadow-2xl transition-all duration-300 ${isLoading ? 'bg-heart-text-tertiary text-heart-bg cursor-not-allowed opacity-50' : 'bg-heart-text-primary text-heart-bg haptic-touch'}`}
        >
          {isLoading ? 'ANALYZING...' : 'ANALYZE HEART HEALTH'}
        </motion.button>
      </div>
    </div>
  );
};

export default CalculatorForm;
