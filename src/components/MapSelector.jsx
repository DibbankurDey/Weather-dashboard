import React, { useMemo } from 'react';
import { MapPin, Thermometer, Wind, Eye, Globe } from 'lucide-react';
import './MapSelector.css';

const MapSelector = ({ regions, selectedRegion, onSelectRegion }) => {
  // Static coordinates mapping to resolve distances for connection drawing
  const baseCoords = {
    'pacific-northwest': { lat: 47.6062, lon: -122.3321, x: 18, y: 20 },
    'west-coast': { lat: 37.7749, lon: -122.4194, x: 12, y: 45 },
    'midwest': { lat: 41.8781, lon: -87.6298, x: 58, y: 35 },
    'east-coast': { lat: 40.7128, lon: -74.0060, x: 82, y: 30 },
    'south': { lat: 25.7617, lon: -80.1918, x: 80, y: 80 }
  };

  const connections = [
    { from: 'pacific-northwest', to: 'west-coast' },
    { from: 'west-coast', to: 'midwest' },
    { from: 'midwest', to: 'east-coast' },
    { from: 'midwest', to: 'south' },
    { from: 'east-coast', to: 'south' }
  ];

  // Helper to check if a location is in the continental US bounding box and get x,y
  const getDynamicCoords = (region) => {
    // If it has pre-defined x and y, use them
    if (region.x !== undefined && region.y !== undefined) {
      return { x: region.x, y: region.y, isUS: true };
    }
    
    // Otherwise calculate from lat/lon
    const { latitude: lat, longitude: lon } = region;
    if (lat >= 24.5 && lat <= 49.0 && lon >= -125.0 && lon <= -66.9) {
      // Longitude: -125 to -66.9
      const x = ((lon - (-125.0)) / (-66.9 - (-125.0))) * 100;
      // Latitude: 49 to 24.5
      const y = ((49.0 - lat) / (49.0 - 24.5)) * 100;
      return { x, y, isUS: true };
    }
    
    return { x: null, y: null, isUS: false };
  };

  // Find closest base station to a custom US station
  const closestBaseStation = useMemo(() => {
    if (!selectedRegion || selectedRegion.x !== undefined) return null;
    
    const coords = getDynamicCoords(selectedRegion);
    if (!coords.isUS) return null;

    let minD = Infinity;
    let closestId = null;
    
    Object.entries(baseCoords).forEach(([id, base]) => {
      const d = Math.sqrt(
        Math.pow(base.lat - selectedRegion.latitude, 2) + 
        Math.pow(base.lon - selectedRegion.longitude, 2)
      );
      if (d < minD) {
        minD = d;
        closestId = id;
      }
    });

    return closestId ? { id: closestId, ...baseCoords[closestId] } : null;
  }, [selectedRegion]);

  // Coordinates of the selected active region
  const activeCoords = useMemo(() => {
    return selectedRegion ? getDynamicCoords(selectedRegion) : null;
  }, [selectedRegion]);

  // List of active pins to render
  const mapPins = useMemo(() => {
    return regions.map(reg => {
      const coords = getDynamicCoords(reg);
      return {
        ...reg,
        ...coords
      };
    }).filter(pin => pin.isUS); // Only render pins that are in the US
  }, [regions]);

  return (
    <div className="map-selector glass-panel">
      <div className="map-placeholder">
        {/* Network Map SVG Overlay */}
        <svg className="map-network-svg" width="100%" height="100%">
          <defs>
            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(96, 165, 250, 0.15)" />
              <stop offset="50%" stopColor="rgba(167, 139, 250, 0.25)" />
              <stop offset="100%" stopColor="rgba(96, 165, 250, 0.15)" />
            </linearGradient>
            <linearGradient id="dynamic-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(16, 185, 129, 0.3)" />
              <stop offset="100%" stopColor="rgba(96, 165, 250, 0.1)" />
            </linearGradient>
          </defs>
          
          {/* Base Connection Lines */}
          {connections.map((conn, idx) => {
            const start = baseCoords[conn.from];
            const end = baseCoords[conn.to];
            return (
              <line
                key={idx}
                x1={`${start.x}%`}
                y1={`${start.y}%`}
                x2={`${end.x}%`}
                y2={`${end.y}%`}
                className="network-line"
                stroke="url(#line-gradient)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            );
          })}

          {/* Dynamic Connection to Closest Station */}
          {closestBaseStation && activeCoords && activeCoords.isUS && (
            <line
              x1={`${closestBaseStation.x}%`}
              y1={`${closestBaseStation.y}%`}
              x2={`${activeCoords.x}%`}
              y2={`${activeCoords.y}%`}
              className="network-line active-dynamic-link"
              stroke="url(#dynamic-gradient)"
              strokeWidth="2"
              strokeDasharray="2 2"
            />
          )}
        </svg>

        {/* Pin Markers */}
        {mapPins.map((region) => {
          const isActive = selectedRegion.id === region.id;
          const isCustom = region.id.startsWith('custom-');
          return (
            <div
              key={region.id}
              className={`map-node ${isActive ? 'active' : ''} ${isCustom ? 'custom' : ''}`}
              style={{ left: `${region.x}%`, top: `${region.y}%` }}
              onClick={() => onSelectRegion(region)}
            >
              <div className="node-marker">
                <MapPin 
                  size={isActive ? 24 : 18} 
                  color={isActive ? (isCustom ? '#10b981' : region.current.colorTheme) : '#94a3b8'} 
                  className={`pin-icon ${isActive ? 'pulse' : ''}`}
                />
                <div 
                  className="pulse-ring" 
                  style={{ backgroundColor: isCustom ? '#10b981' : region.current.colorTheme }}
                ></div>
              </div>

              {/* Tooltip on hover */}
              <div className="node-tooltip glass-panel">
                <span className="tooltip-name">{region.name}</span>
                <span className="tooltip-temp">{region.current.temp}°F</span>
                <span className="tooltip-condition">{region.current.condition}</span>
              </div>
            </div>
          );
        })}

        {/* Map Header or Selection Status Overlay Card */}
        <div className="map-info-card glass-panel">
          <div className="info-card-header">
            {activeCoords && activeCoords.isUS ? (
              <span className="hub-tag">Active Node Online</span>
            ) : (
              <span className="hub-tag global-tag">
                <Globe size={10} className="inline-icon" /> Global Feed Online
              </span>
            )}
            <h4>{selectedRegion.city}</h4>
          </div>
          <div className="info-card-body">
            <div className="info-stat">
              <Thermometer size={14} className="stat-icon" />
              <span>{selectedRegion.current.temp}°F</span>
            </div>
            <div className="info-stat">
              <Wind size={14} className="stat-icon" />
              <span>{selectedRegion.current.wind}</span>
            </div>
            <div className="info-stat">
              <Eye size={14} className="stat-icon" />
              <span>{selectedRegion.current.condition}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapSelector;
