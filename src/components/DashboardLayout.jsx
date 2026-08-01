import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { Search, X, Navigation, Loader2, Globe } from 'lucide-react';
import './DashboardLayout.css';
import WeatherWidget from './WeatherWidget';
import AnalyticsChart from './AnalyticsChart';
import MapSelector from './MapSelector';
import StationOverview from './StationOverview';
import { weatherData } from '../data/weatherData';
import {
  searchGlobalLocations,
  fetchWeatherForLocation,
  reverseGeocodeCoords,
} from '../utils/weatherApi';

const DashboardLayout = () => {
  const [tempUnit, setTempUnit] = useState('fahrenheit'); // 'fahrenheit' | 'celsius'
  const [stations, setStations] = useState(weatherData);
  const [selectedRegion, setSelectedRegion] = useState(weatherData[0]);

  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingWeather, setIsLoadingWeather] = useState(false);
  const [isGpsLoading, setIsGpsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const dropdownRef = useRef(null);

  // Debounced search using Open-Meteo Geocoding API
  useEffect(() => {
    const query = searchQuery.trim();
    if (query.length < 2) {
      setSuggestions([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(async () => {
      const results = await searchGlobalLocations(query);
      setSuggestions(results);
      setIsSearching(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch real-time weather data for a given location payload
  const loadWeatherForLocation = useCallback(async (locNode, unit = tempUnit) => {
    setIsLoadingWeather(true);
    try {
      const weatherPayload = await fetchWeatherForLocation(
        locNode.latitude,
        locNode.longitude,
        unit
      );

      const updatedNode = {
        ...locNode,
        current: weatherPayload.current,
        forecast: weatherPayload.forecast,
      };

      setStations((prev) => {
        const index = prev.findIndex((s) => s.id === updatedNode.id);
        if (index >= 0) {
          const next = [...prev];
          next[index] = updatedNode;
          return next;
        }
        return [...prev, updatedNode];
      });

      setSelectedRegion(updatedNode);
    } catch (err) {
      console.error('Failed to load weather for region:', err);
    } finally {
      setIsLoadingWeather(false);
    }
  }, [tempUnit]);

  // Fetch weather for initial selected region on mount or when unit changes
  useEffect(() => {
    if (selectedRegion && selectedRegion.latitude && selectedRegion.longitude) {
      loadWeatherForLocation(selectedRegion, tempUnit);
    }
  }, [tempUnit]);

  // Handle click on search suggestion result
  const handleSelectSuggestion = async (loc) => {
    setSearchQuery('');
    setSuggestions([]);
    setIsFocused(false);
    await loadWeatherForLocation(loc, tempUnit);
  };

  // Handle GPS location trigger
  const handleGPSLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setIsGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const meta = await reverseGeocodeCoords(latitude, longitude);

        const gpsNode = {
          id: `gps-${latitude.toFixed(3)}-${longitude.toFixed(3)}`,
          name: meta.name,
          city: meta.city,
          country: meta.country,
          countryCode: meta.countryCode,
          latitude: latitude,
          longitude: longitude,
        };

        await loadWeatherForLocation(gpsNode, tempUnit);
        setIsGpsLoading(false);
      },
      (error) => {
        console.warn('Geolocation error fallback:', error.message);
        setIsGpsLoading(false);
        alert('Could not retrieve your precise location. Please allow location permissions.');
      },
      { timeout: 10000 }
    );
  };

  // Handle map click anywhere on Earth
  const handleMapClick = async (lat, lon) => {
    const meta = await reverseGeocodeCoords(lat, lon);
    const mapNode = {
      id: `map-${lat.toFixed(3)}-${lon.toFixed(3)}`,
      name: meta.name,
      city: meta.city,
      country: meta.country,
      countryCode: meta.countryCode,
      latitude: lat,
      longitude: lon,
    };

    await loadWeatherForLocation(mapNode, tempUnit);
  };

  // Handle selecting a station from the list or map
  const handleSelectRegion = (region) => {
    setSelectedRegion(region);
    setSearchQuery('');
    setIsFocused(false);
    loadWeatherForLocation(region, tempUnit);
  };

  // Close search suggestions dropdown on click outside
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
          <div className="brand-title">
            <Globe className="brand-globe-icon" size={24} />
            <h1>Global Weather Analytics</h1>
          </div>
          <span className="live-indicator">
            <span className="live-dot"></span> Worldwide Real-Time
          </span>
        </div>

        <div className="header-controls" ref={dropdownRef}>
          {/* Temperature Unit Switcher */}
          <div className="unit-toggle-container">
            <button
              className={`unit-btn ${tempUnit === 'celsius' ? 'active' : ''}`}
              onClick={() => setTempUnit('celsius')}
            >
              &deg;C
            </button>
            <button
              className={`unit-btn ${tempUnit === 'fahrenheit' ? 'active' : ''}`}
              onClick={() => setTempUnit('fahrenheit')}
            >
              &deg;F
            </button>
          </div>

          {/* Global Search Input */}
          <div className={`search-wrapper ${isFocused ? 'focused' : ''}`}>
            <Search className="search-icon" size={18} />
            <input
              type="text"
              placeholder="Search any place on Earth (e.g. Tokyo, Cairo, Paris...)"
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              disabled={isLoadingWeather}
            />

            {/* GPS Location Button */}
            <button
              className={`gps-location-btn ${isGpsLoading ? 'loading' : ''}`}
              title="Locate My Position on Earth"
              onClick={handleGPSLocation}
              disabled={isGpsLoading || isLoadingWeather}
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
                onClick={() => {
                  setSearchQuery('');
                  setSuggestions([]);
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Search Results Dropdown */}
          {isFocused && (suggestions.length > 0 || isSearching) && (
            <div className="search-dropdown glass-panel">
              {isSearching ? (
                <div className="dropdown-loading">
                  <Loader2 size={18} className="spin-icon" />
                  <span>Searching places worldwide...</span>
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
                    <span className="item-country-code">{loc.countryCode}</span>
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
            regions={stations}
            selectedRegion={selectedRegion}
            onSelectRegion={handleSelectRegion}
            onMapClick={handleMapClick}
            isLoading={isLoadingWeather}
          />
          <AnalyticsChart selectedRegion={selectedRegion} tempUnit={tempUnit} />
        </div>
        <aside className="side-panel">
          <WeatherWidget selectedRegion={selectedRegion} tempUnit={tempUnit} />
          <StationOverview
            regions={stations}
            selectedRegion={selectedRegion}
            onSelectRegion={handleSelectRegion}
            tempUnit={tempUnit}
          />
        </aside>
      </main>
    </div>
  );
};

export default DashboardLayout;
