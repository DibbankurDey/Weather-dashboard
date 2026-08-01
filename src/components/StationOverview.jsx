import React from 'react';
import { 
  Sun, 
  CloudRain, 
  CloudLightning, 
  Wind, 
  CloudDrizzle,
  Cloud,
  ChevronRight
} from 'lucide-react';
import './StationOverview.css';

const StationOverview = ({ regions, selectedRegion, onSelectRegion, tempUnit = 'fahrenheit' }) => {
  // Weather icon mapper
  const renderWeatherIcon = (iconName, colorTheme) => {
    const size = 18;
    const color = colorTheme || '#fcd34d';

    switch (iconName) {
      case 'Sun':
        return <Sun size={size} color={color} />;
      case 'CloudRain':
        return <CloudRain size={size} color={color} />;
      case 'CloudLightning':
        return <CloudLightning size={size} color={color} />;
      case 'Wind':
        return <Wind size={size} color={color} />;
      case 'CloudDrizzle':
        return <CloudDrizzle size={size} color={color} />;
      case 'Cloud':
        return <Cloud size={size} color={color} />;
      default:
        return <Sun size={size} color={color} />;
    }
  };

  const unitSymbol = tempUnit === 'celsius' ? '°C' : '°F';

  return (
    <div className="station-overview glass-panel">
      <div className="overview-header">
        <div className="header-title-group">
          <h3>Active Stations</h3>
          <p className="overview-subtitle">Worldwide Geo Feeds</p>
        </div>
        <span className="station-count-badge">{regions.length} Stations</span>
      </div>

      <div className="station-list">
        {regions.map((region) => {
          const isActive = selectedRegion?.id === region.id;
          const isCustom = region.id.startsWith('geo-') || region.id.startsWith('map-') || region.id.startsWith('gps-');
          const { current, city, name, countryCode } = region;

          return (
            <div
              key={region.id}
              className={`station-item ${isActive ? 'active' : ''} ${isCustom ? 'custom-station' : ''}`}
              onClick={() => onSelectRegion(region)}
            >
              <div className="station-item-left">
                <div className="status-dot-wrapper">
                  <span className="status-dot"></span>
                </div>
                <div className="station-meta">
                  <div className="name-wrapper">
                    <span className="station-name">{name}</span>
                    {countryCode && <span className="custom-badge">{countryCode}</span>}
                  </div>
                  <span className="station-city">{city}</span>
                </div>
              </div>

              <div className="station-item-right">
                {current && (
                  <div className="station-mini-weather">
                    {renderWeatherIcon(current.icon, current.colorTheme)}
                    <span className="station-temp-val">{current.temp}{unitSymbol}</span>
                  </div>
                )}
                <ChevronRight className="chevron-icon" size={16} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StationOverview;
