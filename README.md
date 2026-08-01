# 🌦️ Global Weather Analytics Dashboard

A modern, high-performance interactive global weather analytics dashboard built with **React 18 + Vite 5**. Real-time weather data and worldwide location geocoding powered by **Open-Meteo API**—zero API keys required!

---

## ✨ Features

- 🌍 **Interactive World Map** — Equirectangular Mercator SVG world canvas with dynamic coordinate plotting and **click-to-fetch** weather anywhere on Earth.
- 🔍 **Worldwide City Search** — Real-time debounced geocoding search across millions of global cities, regions, and countries.
- 🌡️ **Temperature Unit Switcher** — Instant interactive toggle between **Celsius (°C)** and **Fahrenheit (°F)** with metric/imperial wind speed conversions (`mph` / `km/h`).
- 📍 **Live GPS Location** — Browser geolocation integration (`navigator.geolocation`) with reverse geocoding to auto-detect your location on Earth.
- 📊 **7-Day Forecast Analytics** — Interactive Chart.js trend visualization for Temperature, Precipitation probability, and Wind Speed.
- 🎨 **Deep Sunset Crimson Theme** — Glassmorphism UI with smooth CSS micro-animations, theme-matched weather icons, and responsive desktop/mobile layouts.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| Vite 5 | Build Tool & Dev Server |
| Open-Meteo API | Free Public Weather & Geocoding Service |
| Chart.js + react-chartjs-2 | Analytics Forecast Charts |
| Lucide React | Modern Weather Icons |
| Vanilla CSS | Glassmorphism & Custom Animations |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)

### Quick Start

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/weather-dashboard.git

# Navigate into the directory
cd weather-dashboard

# Install dependencies (if not already installed)
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production
```bash
npm run build
```

---

## 📝 License

MIT License — feel free to use, modify, and distribute.
