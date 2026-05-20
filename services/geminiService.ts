
import { QRISK3Data, RiskResult } from "../types";

export const getAIRecommendations = async (data: QRISK3Data): Promise<RiskResult> => {
  const response = await fetch("/api/analyze", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const text = await response.text();
    let errorMessage = "Analysis failed";
    try {
      const errorData = JSON.parse(text);
      errorMessage = errorData.error || errorMessage;
    } catch {
      errorMessage = `Server Error (${response.status}): ${text.substring(0, 100)}`;
    }
    throw new Error(errorMessage);
  }

  const textRes = await response.text();
  try {
    return JSON.parse(textRes);
  } catch {
    throw new Error(`Invalid JSON response: ${textRes.substring(0, 100)}`);
  }
};
