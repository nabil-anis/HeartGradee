# HeartGrade - QRISK3 Cardiovascular Risk Calculator

HeartGrade is a sophisticated, high-performance cardiovascular risk assessment tool built with React, TypeScript, and Tailwind CSS. It utilizes the validated QRISK3-2017 algorithm to provide users with a 10-year probability of developing cardiovascular disease.

## Features

- **Interactive Risk Assessment**: A multi-step form designed for high-density data entry with a focus on precision and usability.
- **Real-time Data Visualization**:
  - **Biometric Telemetry**: Visual representation of BMI, Blood Pressure, and Lipid ratios.
  - **Risk Vector Breakdown**: Interactive stacked bar charts showing the contribution of different factors to the overall risk.
  - **Biometric Variance Radar**: A radar chart visualizing the user's health profile across multiple dimensions.
- **AI-Powered Insights**: Contextual interpretation of results with actionable recommendations.
- **High-Performance UI**: Built with a "Hardware/Specialist Tool" aesthetic, featuring smooth animations and a dark, focused interface.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Data Visualization**: Recharts
- **Icons**: Lucide React

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Disclaimer

This application is for educational purposes only. It utilizes the QRISK3-2017 engine but is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
