/**
 * Weather API Service using Open-Meteo (Free Public API, no API keys required)
 * Handles global location geocoding and real-time forecast data fetching.
 */

// Translate WMO Weather Interpretation Codes (0–99) to UI metadata
export const parseWmoCode = (code) => {
  if (code === 0) {
    return { condition: 'Clear Sky', icon: 'Sun', themeName: 'sunny', colorTheme: '#fcd34d' };
  } else if (code >= 1 && code <= 3) {
    return { condition: code === 1 ? 'Mainly Clear' : code === 2 ? 'Partly Cloudy' : 'Overcast', icon: 'Cloud', themeName: 'windy', colorTheme: '#cbd5e1' };
  } else if (code === 45 || code === 48) {
    return { condition: 'Foggy', icon: 'Wind', themeName: 'windy', colorTheme: '#94a3b8' };
  } else if (code >= 51 && code <= 57) {
    return { condition: 'Drizzle', icon: 'CloudDrizzle', themeName: 'showers', colorTheme: '#38bdf8' };
  } else if (code >= 61 && code <= 67) {
    return { condition: 'Rain', icon: 'CloudRain', themeName: 'rainy', colorTheme: '#60a5fa' };
  } else if (code >= 71 && code <= 77) {
    return { condition: 'Snowfall', icon: 'CloudRain', themeName: 'showers', colorTheme: '#a5f3fc' };
  } else if (code >= 80 && code <= 82) {
    return { condition: 'Rain Showers', icon: 'CloudRain', themeName: 'rainy', colorTheme: '#38bdf8' };
  } else if (code === 85 || code === 86) {
    return { condition: 'Snow Showers', icon: 'CloudRain', themeName: 'showers', colorTheme: '#7dd3fc' };
  } else if (code >= 95 && code <= 99) {
    return { condition: 'Thunderstorm', icon: 'CloudLightning', themeName: 'thunder', colorTheme: '#a78bfa' };
  }
  return { condition: 'Clear Sky', icon: 'Sun', themeName: 'sunny', colorTheme: '#fcd34d' };
};

// Convert ISO date strings to day abbreviations (Mon, Tue, etc.)
const formatDayName = (dateStr) => {
  if (!dateStr) return 'N/A';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { weekday: 'short' });
};

/**
 * Search global locations via Open-Meteo Geocoding API
 * @param {string} query Search keyword (city, country, region)
 * @returns {Promise<Array>} List of formatted location objects
 */
export const searchGlobalLocations = async (query) => {
  if (!query || query.trim().length < 2) return [];

  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        query.trim()
      )}&count=10&language=en&format=json`
    );

    if (!response.ok) {
      throw new Error(`Geocoding HTTP error: ${response.status}`);
    }

    const data = await response.json();
    if (!data || !data.results || !Array.isArray(data.results)) return [];

    return data.results.map((loc) => {
      const parts = [loc.name];
      if (loc.admin1 && loc.admin1 !== loc.name) parts.push(loc.admin1);
      if (loc.country) parts.push(loc.country);

      return {
        id: `geo-${loc.id || Math.random().toString(36).substr(2, 9)}`,
        name: loc.name,
        city: parts.join(', '),
        country: loc.country || '',
        countryCode: loc.country_code ? loc.country_code.toUpperCase() : 'GLOBE',
        latitude: loc.latitude,
        longitude: loc.longitude,
      };
    });
  } catch (err) {
    console.error('Failed to search global locations:', err);
    return [];
  }
};

/**
 * Reverse geocode coordinates to location name via OpenStreetMap Nominatim
 */
export const reverseGeocodeCoords = async (latitude, longitude) => {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&zoom=10`,
      { headers: { 'User-Agent': 'WeatherAnalyticsDashboard/1.0' } }
    );
    if (res.ok) {
      const data = await res.json();
      const addr = data.address || {};
      const city = addr.city || addr.town || addr.village || addr.municipality || addr.state || 'Map Location';
      const country = addr.country || '';
      return {
        name: city,
        city: country ? `${city}, ${country}` : city,
        country: country,
        countryCode: addr.country_code ? addr.country_code.toUpperCase() : 'MAP'
      };
    }
  } catch (e) {
    // Graceful fallback
  }
  return {
    name: 'Map Location',
    city: `Coords (${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°)`,
    country: 'Custom Coordinates',
    countryCode: 'MAP'
  };
};

/**
 * Fetch real-time weather & 7-day forecast from Open-Meteo
 * @param {number} latitude
 * @param {number} longitude
 * @param {'fahrenheit' | 'celsius'} tempUnit
 * @returns {Promise<Object>} Weather payload
 */
export const fetchWeatherForLocation = async (latitude, longitude, tempUnit = 'fahrenheit') => {
  const isFahrenheit = tempUnit === 'fahrenheit';
  const tempUnitParam = isFahrenheit ? '&temperature_unit=fahrenheit' : '';
  const windUnitParam = isFahrenheit ? '&wind_speed_unit=mph' : '&wind_speed_unit=kmh';

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,weather_code,cloud_cover,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max&timezone=auto${tempUnitParam}${windUnitParam}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Weather API error: ${response.status}`);

    const data = await response.json();
    const currentData = data.current || {};
    const dailyData = data.daily || {};

    const weatherMeta = parseWmoCode(currentData.weather_code ?? 0);

    const timeList = dailyData.time || [];
    const labels = timeList.map(formatDayName);

    const tempMaxList = dailyData.temperature_2m_max || [];
    const tempMinList = dailyData.temperature_2m_min || [];

    const dailyTemps = tempMaxList.map((max, idx) => {
      const min = tempMinList[idx] ?? max;
      return Math.round((max + min) / 2);
    });

    const precipList = dailyData.precipitation_sum || [];
    const windList = dailyData.wind_speed_10m_max || [];

    const windUnitSymbol = isFahrenheit ? 'mph' : 'km/h';

    return {
      current: {
        temp: Math.round(currentData.temperature_2m ?? 0),
        feelsLike: Math.round(currentData.apparent_temperature ?? currentData.temperature_2m ?? 0),
        condition: weatherMeta.condition,
        humidity: `${Math.round(currentData.relative_humidity_2m ?? 50)}%`,
        wind: `${Math.round(currentData.wind_speed_10m ?? 0)} ${windUnitSymbol}`,
        cloudCover: `${Math.round(currentData.cloud_cover ?? 0)}%`,
        icon: weatherMeta.icon,
        colorTheme: weatherMeta.colorTheme,
        themeName: weatherMeta.themeName,
      },
      forecast: {
        labels: labels.length ? labels : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        temperature: dailyTemps,
        tempMax: tempMaxList.map(Math.round),
        tempMin: tempMinList.map(Math.round),
        precipitation: precipList.map(p => Math.min(100, Math.round((p || 0) * 10))),
        windSpeed: windList.map(Math.round),
      }
    };
  } catch (err) {
    console.error('Failed to fetch Open-Meteo weather:', err);
    throw err;
  }
};
