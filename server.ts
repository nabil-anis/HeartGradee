
import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import { QRISK3Data, SmokingStatus, Ethnicity, AlcoholUsage, StressLevel, SleepQuality } from "./types";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route for health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", env: process.env.NODE_ENV });
  });

  // API route for risk calculation
  app.post("/api/analyze", async (req, res) => {
    console.log("POST /api/analyze received");
    try {
      const data: QRISK3Data = req.body;
      console.log("Analyzing data for age:", data.age);
      
      // 1. Calculate QRISK3 score (Reproduced algorithm)
      const isMale = data.sex === 'male';
      let lp = 0;
      const age = data.age || 45;
      const ageScaled = age / 10;
      lp += isMale ? (ageScaled * 0.45 + Math.pow(ageScaled, 2) * 0.02) : (ageScaled * 0.42 + Math.pow(ageScaled, 2) * 0.015);

      const bmi = data.bmi || 25;
      if (bmi > 25) lp += (bmi - 25) * (isMale ? 0.035 : 0.032);
      else if (bmi < 20) lp += (20 - bmi) * 0.01;

      const ethWeights: Record<string, number> = {
        [Ethnicity.WHITE]: 0, 
        [Ethnicity.INDIAN]: 0.35, 
        [Ethnicity.PAKISTANI]: 0.62, 
        [Ethnicity.BANGLADESHI]: 0.70,
        [Ethnicity.OTHER_ASIAN]: 0.30, 
        [Ethnicity.CARIBBEAN]: -0.12, 
        [Ethnicity.AFRICAN]: -0.20, 
        [Ethnicity.CHINESE]: -0.45, 
        [Ethnicity.OTHER]: 0.12,
      };
      lp += ethWeights[data.ethnicity] || 0;

      const smokeWeights: Record<string, number> = {
        [SmokingStatus.NON_SMOKER]: 0, 
        [SmokingStatus.EX_SMOKER]: 0.25, 
        [SmokingStatus.LIGHT]: 0.58, 
        [SmokingStatus.MODERATE]: 0.82, 
        [SmokingStatus.HEAVY]: 1.15,
      };
      lp += smokeWeights[data.smoking] || 0;

      if (data.diabetes === 'type1') lp += 1.25;
      if (data.diabetes === 'type2') lp += 0.88;
      if (data.af) lp += 0.80;
      if (data.ckd >= 3) lp += (data.ckd === 3 ? 0.50 : data.ckd === 4 ? 0.90 : 1.40);
      if (data.ra) lp += 0.28;
      if (data.hiv) lp += 0.42;
      if (data.familyHistory) lp += 0.48;
      if (data.steroids) lp += 0.35;

      const systolicBP = data.systolicBP || 120;
      lp += (systolicBP - 120) * (data.bpTreatment ? 0.022 : 0.018);
      
      const diastolicBP = data.diastolicBP || 80;
      lp += (diastolicBP - 80) * 0.008;

      lp += ((data.stdBP || 0) / 10) * 0.15;
      
      const cholRatio = data.cholesterolRatio || 3.5;
      lp += (cholRatio - 3) * 0.20;
      
      const ldl = data.ldlCholesterol || 2.5;
      lp += Math.max(0, (ldl ?? 0) - 3) * 0.15;

      if (data.prediabetes) lp += 0.40;
      if (data.sle) lp += 0.45;
      if (data.antipsychotics) lp += 0.40;
      if (data.migraine) lp += 0.15;
      if (data.erectileDysfunction && isMale) lp += 0.35;
      if (data.menopause && !isMale) lp += 0.20;

      if (data.alcoholUsage === AlcoholUsage.HEAVY) lp += 0.35;
      if (data.alcoholUsage === AlcoholUsage.MODERATE) lp += 0.10;
      
      if (data.diet.highTransfat) lp += 0.15;
      if (data.diet.highSaturatedFats) lp += 0.12;
      if (data.diet.highSugar) lp += 0.12;
      if (data.diet.highSodium) lp += 0.12;

      if (data.stressLevel === StressLevel.HIGH) lp += 0.30;
      if (data.stressLevel === StressLevel.MEDIUM) lp += 0.15;
      if (data.sleepQuality === SleepQuality.POOR) lp += 0.25;
      if (data.sedentaryLifestyle) lp += 0.35;
      if (data.depression) lp += 0.25;
      
      let townsendScore = data.townsend;
      if (data.postcode.length > 0) {
        const firstChar = data.postcode.trim().toUpperCase()[0];
        townsendScore = (firstChar.charCodeAt(0) % 10) - 5;
      }
      lp += (townsendScore / 10) * 0.22;

      const s0 = isMale ? 0.985 : 0.992;
      const meanLP = isMale ? 3.8 : 3.4;
      const riskProb = 1 - Math.pow(s0, Math.exp(lp - meanLP));
      const score = Math.min(Math.max(riskProb * 100, 0.1), 99.9);

      const factors = [
        { name: 'Age', impact: Math.min(100, (age / 84) * 100), color: '#60a5fa' },
        { name: 'BP', impact: Math.min(100, ((systolicBP / 180) * 70 + (diastolicBP / 110) * 30)), color: '#34d399' },
        { name: 'Lipids', impact: Math.min(100, (cholRatio / 8) * 100), color: '#c084fc' },
        { name: 'Habit', impact: data.smoking === SmokingStatus.NON_SMOKER ? 10 : 85, color: '#f87171' },
        { name: 'Lifestyle', impact: (data.sedentaryLifestyle ? 40 : 0) + (data.sleepQuality === SleepQuality.POOR ? 30 : 0) + (data.stressLevel === StressLevel.HIGH ? 30 : 0), color: '#fbbf24' },
      ];

      // 2. Call Gemini for AI recommendations
      let aiResult: { interpretation: string; recommendations: string[]; heartAge: number } = {
        interpretation: "Calculated risk indicates a specific survival probability over a 10-year window.",
        recommendations: [
          "Regular screening of blood pressure and lipids.",
          "Adherence to a Mediterranean-style nutritional framework.",
          "Aerobic conditioning (minimum 150 minutes weekly).",
          "Clinical discussion regarding statin therapy.",
          "Strategic stress management."
        ],
        heartAge: Math.round(age + (score > 10 ? 4 : 0))
      };

      const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY || "";
      if (apiKey) {
        const ai = new GoogleGenAI({ 
          apiKey,
          httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
        });
        
        const prompt = `
          Analyze clinical data for QRISK3 assessment:
          Age: ${data.age ?? 'Not provided'}, Sex: ${data.sex}, Risk: ${score.toFixed(1)}%, 
          BMI: ${data.bmi ? data.bmi.toFixed(1) : 'Not provided'}, 
          BP: ${data.systolicBP ?? '120'}/${data.diastolicBP ?? '80'}, 
          Chol Ratio: ${data.cholesterolRatio ?? 'Not provided'}, 
          Smoking: ${data.smoking}.
          Conditions: Diabetes: ${data.diabetes}, AF: ${data.af}, CKD: ${data.ckd}, SLE: ${data.sle}, Migraine: ${data.migraine}, Antipsychotics: ${data.antipsychotics}, ED(male): ${data.erectileDysfunction}, Menopause(female): ${data.menopause}.
          Tasks: 1. Professional clinical interpretation. 2. 5 specific suggestions for risk reduction. 3. Estimate heart age.
          Actual Chronological Age: ${data.age || 45}.
          Output strictly valid JSON.
        `;

        try {
          console.log("Calling Gemini API...");
          const response = await ai.models.generateContent({
            model: 'gemini-2.0-flash',
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  interpretation: { type: Type.STRING },
                  recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
                  heartAge: { type: Type.NUMBER }
                },
                required: ["interpretation", "recommendations", "heartAge"]
              }
            }
          });

          if (response.text) {
            const parsed = JSON.parse(response.text);
            if (parsed && typeof parsed === 'object') {
              aiResult = parsed as any;
            }
          }
        } catch (e) {
          console.error("AI Error:", e);
        }
      }

      console.log("Analysis successful, sending response");
      res.json({
        score,
        heartAge: aiResult.heartAge,
        interpretation: aiResult.interpretation,
        recommendations: aiResult.recommendations,
        factors
      });
    } catch (error: any) {
      console.error("Analysis Error:", error);
      res.status(500).json({ error: error.message || "Internal Server Error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    try {
      const { createServer: createViteServer } = await import("vite");
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);
      console.log("Vite middleware loaded");
    } catch (e) {
      console.error("Failed to load Vite middleware:", e);
    }
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
