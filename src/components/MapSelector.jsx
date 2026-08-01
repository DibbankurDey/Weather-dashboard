import React, { useMemo, useRef } from 'react';
import { MapPin, Thermometer, Wind, Eye, Globe } from 'lucide-react';
import './MapSelector.css';

const MapSelector = ({ regions = [], selectedRegion, onSelectRegion, onMapClick, isLoading }) => {
  const mapRef = useRef(null);

  // Convert Latitude (-90 to +90) & Longitude (-180 to +180) to X%, Y% position on map
  const getCoords = (lat, lon) => {
    if (lat === undefined || lat === null || lon === undefined || lon === null || isNaN(lat) || isNaN(lon)) {
      return { x: 50, y: 50 };
    }
    const x = ((lon + 180) / 360) * 100;
    const y = ((90 - lat) / 180) * 100;
    return { x: Math.max(2, Math.min(98, x)), y: Math.max(5, Math.min(95, y)) };
  };

  // Convert SVG Click event to exact Lat, Lon coordinates on Earth
  const handleSvgClick = (e) => {
    if (!mapRef.current || !onMapClick) return;
    const rect = mapRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const xPercent = (clickX / rect.width) * 100;
    const yPercent = (clickY / rect.height) * 100;

    const lon = (xPercent / 100) * 360 - 180;
    const lat = 90 - (yPercent / 100) * 180;

    onMapClick(parseFloat(lat.toFixed(4)), parseFloat(lon.toFixed(4)));
  };

  const activePos = useMemo(() => {
    if (!selectedRegion) return { x: 50, y: 50 };
    return getCoords(selectedRegion.latitude, selectedRegion.longitude);
  }, [selectedRegion]);

  return (
    <div className="map-selector glass-panel">
      <div className="map-header-bar">
        <div className="map-title-group">
          <Globe size={18} className="globe-icon" />
          <h3>Interactive Global Weather Map</h3>
        </div>
        <span className="map-instruction-tag">Click anywhere on Earth to inspect weather</span>
      </div>

      <div className="map-placeholder" ref={mapRef} onClick={handleSvgClick}>
        {/* World Map SVG Continents Base */}
        <svg className="world-map-svg" viewBox="0 0 1000 500" preserveAspectRatio="none">
          <defs>
            <linearGradient id="grid-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(96, 165, 250, 0.08)" />
              <stop offset="100%" stopColor="rgba(167, 139, 250, 0.03)" />
            </linearGradient>
          </defs>

          {/* Graticule Latitude/Longitude Grid Lines */}
          <line x1="0" y1="250" x2="1000" y2="250" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
          <line x1="500" y1="0" x2="500" y2="500" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />

          <line x1="0" y1="125" x2="1000" y2="125" stroke="rgba(255,255,255,0.03)" />
          <line x1="0" y1="375" x2="1000" y2="375" stroke="rgba(255,255,255,0.03)" />
          <line x1="250" y1="0" x2="250" y2="500" stroke="rgba(255,255,255,0.03)" />
          <line x1="750" y1="0" x2="750" y2="500" stroke="rgba(255,255,255,0.03)" />

          {/* World Continent Outlines */}
          {/* North America */}
          <path d="M 120,60 Q 200,40 320,100 T 280,240 T 150,210 T 80,120 Z" fill="rgba(255, 255, 255, 0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          {/* South America */}
          <path d="M 280,260 Q 380,280 340,430 T 260,450 T 250,310 Z" fill="rgba(255, 255, 255, 0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          {/* Europe */}
          <path d="M 460,70 Q 560,50 600,140 T 500,160 T 450,110 Z" fill="rgba(255, 255, 255, 0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          {/* Africa */}
          <path d="M 450,170 Q 580,180 560,380 T 470,360 T 430,220 Z" fill="rgba(255, 255, 255, 0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          {/* Asia */}
          <path d="M 600,60 Q 880,50 920,240 T 720,260 T 580,150 Z" fill="rgba(255, 255, 255, 0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          {/* Australia */}
          <path d="M 780,310 Q 920,320 890,420 T 780,410 T 760,340 Z" fill="rgba(255, 255, 255, 0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

          {/* Dynamic Connection Lines */}
          {regions.map((reg, idx) => {
            if (!selectedRegion || reg.id === selectedRegion.id) return null;
            const start = getCoords(selectedRegion.latitude, selectedRegion.longitude);
            const end = getCoords(reg.latitude, reg.longitude);
            return (
              <line
                key={`link-${reg.id || idx}`}
                x1={`${start.x}%`}
                y1={`${start.y}%`}
                x2={`${end.x}%`}
                y2={`${end.y}%`}
                stroke="rgba(96, 165, 250, 0.15)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
            );
          })}
        </svg>

        {/* Render Location Pins on Map */}
        {regions.map((region) => {
          const pos = getCoords(region.latitude, region.longitude);
          const isActive = selectedRegion?.id === region.id;
          const isCustom = region.id?.startsWith('geo-') || region.id?.startsWith('map-') || region.id?.startsWith('gps-');

          return (
            <div
              key={region.id}
              className={`map-node ${isActive ? 'active' : ''} ${isCustom ? 'custom' : ''}`}
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectRegion(region);
              }}
            >
              <div className="node-marker">
                <MapPin
                  size={isActive ? 24 : 18}
                  color={isActive ? (isCustom ? '#10b981' : region.current?.colorTheme || '#fcd34d') : '#94a3b8'}
                  className={`pin-icon ${isActive ? 'pulse' : ''}`}
                />
                <div
                  className="pulse-ring"
                  style={{ backgroundColor: isCustom ? '#10b981' : region.current?.colorTheme || '#fcd34d' }}
                ></div>
              </div>

              {/* Tooltip on hover */}
              <div className="node-tooltip glass-panel">
                <span className="tooltip-name">{region.name}</span>
                {region.current && <span className="tooltip-temp">{region.current.temp}&deg;</span>}
                {region.countryCode && <span className="tooltip-flag">{region.countryCode}</span>}
              </div>
            </div>
          );
        })}

        {/* Map Status Overlay Card */}
        {selectedRegion && (
          <div className="map-info-card glass-panel" onClick={(e) => e.stopPropagation()}>
            <div className="info-card-header">
              <span className="hub-tag global-tag">
                <Globe size={11} className="inline-icon" /> Live Geo Node
              </span>
              <h4>{selectedRegion.city || selectedRegion.name}</h4>
              <span className="coord-badge">
                {selectedRegion.latitude?.toFixed(2)}&deg;, {selectedRegion.longitude?.toFixed(2)}&deg;
              </span>
            </div>

            {selectedRegion.current && (
              <div className="info-card-body">
                <div className="info-stat">
                  <Thermometer size={14} className="stat-icon" />
                  <span>{selectedRegion.current.temp}&deg;</span>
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
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MapSelector;
