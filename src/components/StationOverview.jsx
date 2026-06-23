import React from 'react';
import { 
  Sun, 
  CloudRain, 
  CloudLightning, 
  Wind, 
  CloudDrizzle,
  ChevronRight
} from 'lucide-react';
import './StationOverview.css';

const StationOverview = ({ regions, selectedRegion, onSelectRegion }) => {
  // Weather icon mapper
  const renderWeatherIcon = (iconName, colorTheme) => {
    const size = 18;
    switch (iconName) {
      case 'Sun':
        return <Sun size={size} color={colorTheme} />;
      case 'CloudRain':
        return <CloudRain size={size} color={colorTheme} />;
      case 'CloudLightning':
        return <CloudLightning size={size} color={colorTheme} />;
      case 'Wind':
        return <Wind size={size} color={colorTheme} />;
      case 'CloudDrizzle':
        return <CloudDrizzle size={size} color={colorTheme} />;
      default:
        return <Sun size={size} color={colorTheme} />;
    }
  };

  return (
    <div className="station-overview glass-panel">
      <div className="overview-header">
        <div className="header-title-group">
          <h3>Station Monitor</h3>
          <p className="overview-subtitle">All Monitored Regional Feeds</p>
        </div>
        <span className="station-count-badge">{regions.length} Active</span>
      </div>

      <div className="station-list">
        {regions.map((region) => {
          const isActive = selectedRegion.id === region.id;
          const isCustom = region.id.startsWith('custom-');
          const { current, city, name } = region;
          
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
                    {isCustom && <span className="custom-badge">Search</span>}
                  </div>
                  <span className="station-city">{city}</span>
                </div>
              </div>

              <div className="station-item-right">
                <div className="station-mini-weather">
                  {renderWeatherIcon(current.icon, current.colorTheme)}
                  <span className="station-temp-val">{current.temp}°</span>
                </div>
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
