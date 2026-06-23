# 🌦️ Regional Weather Analytics Dashboard

A premium, fully offline-capable interactive weather dashboard built with **React + Vite**. No API keys required!

---

## ✨ Features

- 🗺️ **Interactive Regional Map** — SVG network map with clickable station pins and flowing data-stream animations
- 🌡️ **Dynamic Weather Widget** — Displays real-time simulated conditions with weather-specific themes (Sunny, Rainy, Thunder, Windy, Showers) and animated icons
- 📊 **7-Day Forecast Charts** — Toggle between Temperature (°C), Precipitation (%), and Wind Speed (mph) metrics powered by Chart.js
- 🔍 **Global Offline City Search** — Filter from 12 pre-configured cities (US & global) with live dropdown suggestions
- 📍 **Simulated GPS Location** — Click the navigation icon to auto-detect your location (Denver, CO simulation)
- 🏢 **Station Monitor Sidebar** — Quick-switch between all active feeds with status indicators
- 🎨 **Sunset Crimson Theme** — Premium deep dark warm gradient UI with glassmorphism effects and micro-animations

---

## 🗂️ Pre-configured Locations

| Region | City |
|--------|------|
| West Coast | San Francisco, CA |
| Pacific Northwest | Seattle, WA |
| Midwest | Chicago, IL |
| East Coast | New York, NY |
| South | Miami, FL |
| Searchable | Los Angeles, Boston, Austin, Denver |
| Global | London, Tokyo, Paris |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/weather-dashboard.git

# Navigate into the project directory
cd weather-dashboard

# Install dependencies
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

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| Vite 5 | Build Tool & Dev Server |
| Chart.js + react-chartjs-2 | Analytics Charts |
| Lucide React | Weather Icons |
| Vanilla CSS | Styling & Animations |

---

## 📁 Project Structure

```
weather-dashboard/
├── src/
│   ├── components/
│   │   ├── DashboardLayout.jsx/css   # Main layout & search
│   │   ├── WeatherWidget.jsx/css     # Current weather display
│   │   ├── MapSelector.jsx/css       # Interactive SVG map
│   │   ├── AnalyticsChart.jsx/css    # Forecast chart
│   │   └── StationOverview.jsx/css  # Station list sidebar
│   ├── data/
│   │   └── weatherData.js            # Offline weather database
│   ├── utils/
│   │   └── weatherApi.js             # (Deprecated - offline mode)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                     # Global styles & theme
├── index.html
├── package.json
└── vite.config.js
```

---

## 📝 License

MIT License — feel free to use, modify and distribute.
