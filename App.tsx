
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import CalculatorForm from './components/CalculatorForm';
import ResultsDashboard from './components/ResultsDashboard';
import AboutModal from './components/AboutModal';
import ProcessingDiagram from './components/ProcessingDiagram';
import { QRISK3Data, SmokingStatus, Ethnicity, RiskResult, AlcoholUsage, StressLevel, SleepQuality } from './types';
import { getAIRecommendations } from './services/geminiService';

const initialData: QRISK3Data = {
  age: null,
  sex: 'male',
  ethnicity: Ethnicity.WHITE,
  smoking: SmokingStatus.NON_SMOKER,
  diabetes: 'none',
  prediabetes: false,
  familyHistory: false,
  ckd: 0,
  af: false,
  bpTreatment: false,
  ra: false,
  cholesterolRatio: null,
  ldlCholesterol: null,
  systolicBP: null,
  diastolicBP: null,
  stdBP: null,
  height: null,
  weight: null,
  postcode: '',
  bmi: null,
  townsend: 0,
  hiv: false,
  sle: false,
  antipsychotics: false,
  migraine: false,
  erectileDysfunction: false,
  menopause: false,
  steroids: false,
  alcoholUsage: AlcoholUsage.NONE,
  diet: {
    highTransfat: false,
    highSaturatedFats: false,
    highSugar: false,
    highSodium: false,
  },
  stressLevel: StressLevel.LOW,
  sleepQuality: SleepQuality.GOOD,
  sedentaryLifestyle: false,
  depression: false,
};

const App: React.FC = () => {
  const [data, setData] = useState<QRISK3Data>(initialData);
  const [result, setResult] = useState<RiskResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(true);

  React.useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.setAttribute('data-theme', 'light');
    }
  }, [darkMode]);

  const handleDataChange = (newData: QRISK3Data) => {
    // Calculate BMI whenever height or weight changes
    if (newData.height && newData.weight && newData.height > 0 && newData.weight > 0) {
      const heightInMeters = newData.height / 100;
      const calculatedBmi = newData.weight / (heightInMeters * heightInMeters);
      newData.bmi = calculatedBmi;
    } else {
      newData.bmi = null;
    }
    setData({ ...newData }); // Use new object reference
  };

  const calculateRisk = async () => {
    setError(null);
    setIsCalculating(true);
    // Use direct scrollTop for maximum reliability on all devices
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    try {
      const startTime = Date.now();
      const resultObj = await getAIRecommendations(data);
      const elapsed = Date.now() - startTime;
      
      // Ensure the processing diagram is visible for at least 2.5 seconds
      const minWait = 2500;
      const remainingWait = Math.max(0, minWait - elapsed);

      setTimeout(() => {
        setResult(resultObj);
        setIsCalculating(false);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }, remainingWait);
    } catch (err: any) {
      console.error("Analysis failed:", err);
      setError(err.message || "An unexpected error occurred during clinical analysis.");
      setIsCalculating(false);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  };

  return (
    <>
      <Layout darkMode={darkMode} setDarkMode={setDarkMode} onAboutClick={() => setShowAbout(true)}>
        <AnimatePresence mode="wait">
          {isCalculating ? (
            <motion.div 
              key="calculating"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center min-h-[70vh] py-12"
            >
               <ProcessingDiagram />
            </motion.div>
          ) : result ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <ResultsDashboard data={data} result={result} onBack={() => setResult(null)} darkMode={darkMode} />
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {error && (
                <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-xs font-mono uppercase tracking-widest text-center">
                  Error: {error}
                </div>
              )}
              <CalculatorForm data={data} setData={handleDataChange} onSubmit={calculateRisk} isLoading={isCalculating} />
            </motion.div>
          )}
        </AnimatePresence>
      </Layout>

      {showAbout && <AboutModal onClose={() => setShowAbout(false)} />}
    </>
  );
};

export default App;
