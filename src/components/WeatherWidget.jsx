import React from 'react';
import { 
  Sun, 
  CloudRain, 
  CloudLightning, 
  Wind, 
  CloudDrizzle, 
  Droplets, 
  Cloud,
  TrendingUp,
  TrendingDown,
  Thermometer
} from 'lucide-react';
import './WeatherWidget.css';

const WeatherWidget = ({ selectedRegion, tempUnit = 'fahrenheit' }) => {
  if (!selectedRegion || !selectedRegion.current) return null;

  const { current, forecast, city } = selectedRegion;
  const unitSymbol = tempUnit === 'celsius' ? '°C' : '°F';

  // Dynamically resolve weather icon
  const getWeatherIcon = (iconName) => {
    const iconSize = 64;
    const iconColor = current.colorTheme || '#fcd34d';

    switch (iconName) {
      case 'Sun':
        return <Sun className="weather-icon-large sun-anim" size={iconSize} color={iconColor} />;
      case 'CloudRain':
        return <CloudRain className="weather-icon-large rain-anim" size={iconSize} color={iconColor} />;
      case 'CloudLightning':
        return <CloudLightning className="weather-icon-large storm-anim" size={iconSize} color={iconColor} />;
      case 'Wind':
        return <Wind className="weather-icon-large wind-anim" size={iconSize} color={iconColor} />;
      case 'CloudDrizzle':
        return <CloudDrizzle className="weather-icon-large drizzle-anim" size={iconSize} color={iconColor} />;
      case 'Cloud':
        return <Cloud className="weather-icon-large wind-anim" size={iconSize} color={iconColor} />;
      default:
        return <Sun className="weather-icon-large" size={iconSize} color={iconColor} />;
    }
  };

  // Dynamically calculate high / low temperatures from the weekly forecast
  const highTemp = forecast && forecast.temperature ? Math.max(...forecast.temperature) : current.temp;
  const lowTemp = forecast && forecast.temperature ? Math.min(...forecast.temperature) : current.temp;

  return (
    <div className={`weather-widget glass-panel theme-${current.themeName || 'sunny'}`}>
      <div className="widget-header">
        <div className="title-group">
          <h2>Current Weather</h2>
          <p className="widget-subtitle">Real-time Open-Meteo Feed</p>
        </div>
        <span className="location-badge">{city || selectedRegion.name}</span>
      </div>

      <div className="main-temp">
        {getWeatherIcon(current.icon)}
        <div className="temp-display">
          <span className="temp-value">{current.temp}{unitSymbol}</span>
          <span className="temp-condition">{current.condition}</span>
        </div>
      </div>

      <div className="temp-range">
        <div className="range-item">
          <TrendingUp size={16} className="range-icon high" />
          <span className="range-label">High</span>
          <span className="range-value">{highTemp}{unitSymbol}</span>
        </div>
        <div className="range-divider"></div>
        <div className="range-item">
          <TrendingDown size={16} className="range-icon low" />
          <span className="range-label">Low</span>
          <span className="range-value">{lowTemp}{unitSymbol}</span>
        </div>
      </div>

      <div className="weather-details">
        {current.feelsLike !== undefined && (
          <div className="detail-item">
            <Thermometer size={20} className="detail-icon" />
            <div className="detail-info">
              <span className="detail-label">Feels Like</span>
              <span className="detail-value">{current.feelsLike}{unitSymbol}</span>
            </div>
          </div>
        )}
        <div className="detail-item">
          <Droplets size={20} className="detail-icon" />
          <div className="detail-info">
            <span className="detail-label">Humidity</span>
            <span className="detail-value">{current.humidity}</span>
          </div>
        </div>
        <div className="detail-item">
          <Wind size={20} className="detail-icon" />
          <div className="detail-info">
            <span className="detail-label">Wind</span>
            <span className="detail-value">{current.wind}</span>
          </div>
        </div>
        <div className="detail-item">
          <Cloud size={20} className="detail-icon" />
          <div className="detail-info">
            <span className="detail-label">Cloud Cover</span>
            <span className="detail-value">{current.cloudCover}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
