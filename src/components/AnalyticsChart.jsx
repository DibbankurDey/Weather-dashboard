import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import './AnalyticsChart.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

const AnalyticsChart = ({ selectedRegion, tempUnit = 'fahrenheit' }) => {
  const [activeMetric, setActiveMetric] = useState('temperature');

  if (!selectedRegion || !selectedRegion.forecast) return null;

  const { forecast, current } = selectedRegion;
  const unitSymbol = tempUnit === 'celsius' ? '°C' : '°F';
  const windSymbol = tempUnit === 'celsius' ? 'km/h' : 'mph';

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        titleColor: '#f8fafc',
        bodyColor: '#f8fafc',
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        titleFont: {
          family: 'Inter',
          size: 13,
          weight: 'bold',
        },
        bodyFont: {
          family: 'Inter',
          size: 12,
        },
        callbacks: {
          label: (context) => {
            const val = context.raw;
            if (activeMetric === 'temperature') return `Temperature: ${val}${unitSymbol}`;
            if (activeMetric === 'precipitation') return `Precipitation: ${val}%`;
            if (activeMetric === 'windSpeed') return `Wind Speed: ${val} ${windSymbol}`;
            return val;
          },
        },
      },
    },
    scales: {
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.04)',
        },
        ticks: {
          color: '#94a3b8',
          font: {
            family: 'Inter',
            size: 11,
          },
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#94a3b8',
          font: {
            family: 'Inter',
            size: 11,
          },
        },
      },
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
  };

  const getMetricLabel = () => {
    switch (activeMetric) {
      case 'temperature':
        return `Temperature (${unitSymbol})`;
      case 'precipitation':
        return 'Precipitation (%)';
      case 'windSpeed':
        return `Wind Speed (${windSymbol})`;
      default:
        return 'Value';
    }
  };

  const getMetricData = () => {
    switch (activeMetric) {
      case 'temperature':
        return forecast.temperature;
      case 'precipitation':
        return forecast.precipitation;
      case 'windSpeed':
        return forecast.windSpeed;
      default:
        return [];
    }
  };

  const themeColor = current?.colorTheme || '#60a5fa';
  const fillColor = `${themeColor}22`; // 13% opacity

  const data = {
    labels: forecast.labels,
    datasets: [
      {
        fill: true,
        label: getMetricLabel(),
        data: getMetricData(),
        borderColor: themeColor,
        backgroundColor: fillColor,
        tension: 0.4,
        pointBackgroundColor: themeColor,
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: themeColor,
        pointHoverBorderColor: '#fff',
        pointHoverBorderWidth: 2,
      },
    ],
  };

  return (
    <div className="analytics-chart glass-panel">
      <div className="chart-header">
        <div className="chart-title-area">
          <h3>7-Day Forecast Trends</h3>
          <p className="chart-subtitle">Weekly Open-Meteo Projection</p>
        </div>

        {/* Metric Selector Buttons */}
        <div className="metric-tabs">
          <button
            className={`metric-tab ${activeMetric === 'temperature' ? 'active' : ''}`}
            onClick={() => setActiveMetric('temperature')}
          >
            Temp
          </button>
          <button
            className={`metric-tab ${activeMetric === 'precipitation' ? 'active' : ''}`}
            onClick={() => setActiveMetric('precipitation')}
          >
            Precip
          </button>
          <button
            className={`metric-tab ${activeMetric === 'windSpeed' ? 'active' : ''}`}
            onClick={() => setActiveMetric('windSpeed')}
          >
            Wind
          </button>
        </div>
      </div>
      <div className="chart-container">
        <Line
          options={options}
          data={data}
          key={`${selectedRegion.id}-${activeMetric}-${tempUnit}`}
        />
      </div>
    </div>
  );
};

export default AnalyticsChart;
