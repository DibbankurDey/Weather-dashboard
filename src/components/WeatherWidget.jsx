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
  TrendingDown
} from 'lucide-react';
import './WeatherWidget.css';

const WeatherWidget = ({ selectedRegion }) => {
  if (!selectedRegion) return null;

  const { current, forecast, city } = selectedRegion;

  // Dynamically resolve weather icon
  const getWeatherIcon = (iconName) => {
    const iconSize = 68;
    const iconColor = current.colorTheme;
    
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
      default:
        return <Sun className="weather-icon-large" size={iconSize} color={iconColor} />;
    }
  };

  // Dynamically calculate high / low temperatures from the weekly forecast
  const highTemp = Math.max(...forecast.temperature);
  const lowTemp = Math.min(...forecast.temperature);

  return (
    <div className={`weather-widget glass-panel theme-${current.themeName}`}>
      <div className="widget-header">
        <div className="title-group">
          <h2>Current Weather</h2>
          <p className="widget-subtitle">Real-time Station Feed</p>
        </div>
        <span className="location-badge">{city}</span>
      </div>
      
      <div className="main-temp">
        {getWeatherIcon(current.icon)}
        <div className="temp-display">
          <span className="temp-value">{current.temp}&deg;</span>
          <span className="temp-condition">{current.condition}</span>
        </div>
      </div>

      <div className="temp-range">
        <div className="range-item">
          <TrendingUp size={16} className="range-icon high" />
          <span className="range-label">High</span>
          <span className="range-value">{highTemp}&deg;F</span>
        </div>
        <div className="range-divider"></div>
        <div className="range-item">
          <TrendingDown size={16} className="range-icon low" />
          <span className="range-label">Low</span>
          <span className="range-value">{lowTemp}&deg;F</span>
        </div>
      </div>

      <div className="weather-details">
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
