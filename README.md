# Weather Analytics Dashboard

A real-time weather analytics dashboard built with React, Redux Toolkit, Recharts, and Firebase.

## Features
- 🌍 Real-time weather for multiple cities
- 📈 Interactive charts (hourly, daily, precipitation, wind)
- ❤️ Favorite cities with localStorage persistence
- 🔄 Auto-refresh every 60 seconds with caching
- 🔐 Google Sign-In via Firebase Auth
- 🌡️ Celsius / Fahrenheit toggle

## Tech Stack
- Vite + React
- Redux Toolkit
- Recharts
- Firebase Auth
- WeatherAPI
- Tailwind CSS v4

## Setup
1. Clone the repo
2. Run `npm install`
3. Create `.env` with your keys:
\`\`\`
VITE_WEATHERAPI_KEY=your_key
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_APP_ID=your_app_id
\`\`\`
4. Run `npm run dev`
