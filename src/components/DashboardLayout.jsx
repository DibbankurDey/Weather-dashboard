import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, X, Navigation, Loader2 } from 'lucide-react';
import './DashboardLayout.css';
import WeatherWidget from './WeatherWidget';
import AnalyticsChart from './AnalyticsChart';
import MapSelector from './MapSelector';
import StationOverview from './StationOverview';
import { weatherData, searchableLocations, mockGpsLocation } from '../data/weatherData';

const DashboardLayout = () => {
  const [selectedRegion, setSelectedRegion] = useState(weatherData[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [customStations, setCustomStations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isGpsLoading, setIsGpsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const dropdownRef = useRef(null);

  // Combine static base stations and active searched/GPS custom stations
  const allStations = useMemo(() => {
    return [...weatherData, ...customStations];
  }, [customStations]);

  // Perform local offline filtering for suggestions
  useEffect(() => {
    const query = searchQuery.trim().toLowerCase();
    if (query.length < 2) {
      setSuggestions([]);
      return;
    }

    const filtered = searchableLocations.filter(
      loc =>
        loc.name.toLowerCase().includes(query) ||
        loc.city.toLowerCase().includes(query)
    );
    
    setSuggestions(filtered);
  }, [searchQuery]);

  // Handle click suggestion - add to custom active list
  const handleSelectSuggestion = (loc) => {
    setIsLoading(true);
    setSearchQuery('');
    setSuggestions([]);
    setIsFocused(false);

    // Simulate short network speed render for UX feedback
    setTimeout(() => {
      setCustomStations(prev => {
        const exists = prev.some(item => item.id === loc.id);
        if (exists) return prev;
        return [...prev, loc];
      });
      setSelectedRegion(loc);
      setIsLoading(false);
    }, 300);
  };

  // Simulate browser GPS request using mock database offline
  const handleGPSLocation = () => {
    setIsGpsLoading(true);
    setIsLoading(true);

    // Simulated 600ms load delay to show loading spinner
    setTimeout(() => {
      setCustomStations(prev => {
        const exists = prev.some(item => item.id === mockGpsLocation.id);
        if (exists) return prev;
        return [...prev, mockGpsLocation];
      });

      setSelectedRegion(mockGpsLocation);
      setIsLoading(false);
      setIsGpsLoading(false);
      setIsFocused(false);
    }, 600);
  };

  // Select active station
  const handleSelectRegion = (region) => {
    setSelectedRegion(region);
    setSearchQuery('');
    setIsFocused(false);
  };

  // Close suggestions on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="dashboard-layout">
      <header className="dashboard-header glass-panel">
        <div className="header-brand">
          <h1>Regional Weather Analytics</h1>
          <span className="live-indicator">
            <span className="live-dot"></span> Live Hub
          </span>
        </div>
        
        <div className="header-controls" ref={dropdownRef}>
          <div className={`search-wrapper ${isFocused ? 'focused' : ''}`}>
            <Search className="search-icon" size={18} />
            <input
              type="text"
              placeholder="Search offline city (London, Tokyo, Austin...)"
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              disabled={isLoading}
            />
            
            {/* Simulated GPS Trigger */}
            <button 
              className={`gps-location-btn ${isGpsLoading ? 'loading' : ''}`}
              title="Simulate GPS Location"
              onClick={handleGPSLocation}
              disabled={isLoading}
            >
              {isGpsLoading ? (
                <Loader2 size={16} className="spin-icon" />
              ) : (
                <Navigation size={16} />
              )}
            </button>

            {searchQuery && (
              <button 
                className="clear-search" 
                onClick={() => { setSearchQuery(''); setSuggestions([]); }}
              >
                <X size={16} />
              </button>
            )}
          </div>
          
          {isFocused && (suggestions.length > 0 || isLoading) && (
            <div className="search-dropdown glass-panel">
              {isLoading && suggestions.length === 0 ? (
                <div className="dropdown-loading">
                  <Loader2 size={18} className="spin-icon" />
                  <span>Loading station...</span>
                </div>
              ) : (
                suggestions.map((loc) => (
                  <div
                    key={loc.id}
                    className="dropdown-item"
                    onClick={() => handleSelectSuggestion(loc)}
                  >
                    <div className="item-info">
                      <span className="item-name">{loc.name}</span>
                      <span className="item-city">{loc.city}</span>
                    </div>
                    <span className="item-country-code">MOCK</span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </header>
      
      <main className="dashboard-grid">
        <div className="main-content">
          <MapSelector 
            regions={allStations} 
            selectedRegion={selectedRegion} 
            onSelectRegion={handleSelectRegion} 
          />
          <AnalyticsChart selectedRegion={selectedRegion} />
        </div>
        <aside className="side-panel">
          <WeatherWidget selectedRegion={selectedRegion} />
          <StationOverview 
            regions={allStations} 
            selectedRegion={selectedRegion} 
            onSelectRegion={handleSelectRegion} 
          />
        </aside>
      </main>
    </div>
  );
};

export default DashboardLayout;
