export const weatherData = [
  // 5 Base Regions (Always visible on Map by default)
  {
    id: 'west-coast',
    name: 'West Coast',
    city: 'San Francisco, CA',
    x: 12,
    y: 45,
    latitude: 37.7749,
    longitude: -122.4194,
    current: {
      temp: 22,
      condition: 'Sunny',
      humidity: '45%',
      wind: '12 mph',
      cloudCover: '10%',
      icon: 'Sun',
      colorTheme: '#fcd34d',
      themeName: 'sunny'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [22, 21, 23, 24, 22, 21, 23],
      precipitation: [0, 5, 0, 0, 10, 0, 0],
      windSpeed: [12, 14, 10, 11, 15, 13, 12]
    }
  },
  {
    id: 'pacific-northwest',
    name: 'Pacific Northwest',
    city: 'Seattle, WA',
    x: 18,
    y: 20,
    latitude: 47.6062,
    longitude: -122.3321,
    current: {
      temp: 9,
      condition: 'Showers',
      humidity: '90%',
      wind: '8 mph',
      cloudCover: '95%',
      icon: 'CloudDrizzle',
      colorTheme: '#38bdf8',
      themeName: 'showers'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [9, 10, 8, 11, 9, 8, 9],
      precipitation: [80, 95, 90, 70, 85, 95, 90],
      windSpeed: [8, 10, 12, 7, 9, 11, 8]
    }
  },
  {
    id: 'midwest',
    name: 'Midwest',
    city: 'Chicago, IL',
    x: 58,
    y: 35,
    latitude: 41.8781,
    longitude: -87.6298,
    current: {
      temp: 11,
      condition: 'Windy',
      humidity: '60%',
      wind: '25 mph',
      cloudCover: '60%',
      icon: 'Wind',
      colorTheme: '#cbd5e1',
      themeName: 'windy'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [11, 13, 9, 10, 12, 12, 11],
      precipitation: [20, 30, 45, 10, 15, 25, 40],
      windSpeed: [25, 28, 22, 24, 26, 23, 27]
    }
  },
  {
    id: 'east-coast',
    name: 'East Coast',
    city: 'New York, NY',
    x: 82,
    y: 30,
    latitude: 40.7128,
    longitude: -74.0060,
    current: {
      temp: 14,
      condition: 'Rainy',
      humidity: '85%',
      wind: '18 mph',
      cloudCover: '90%',
      icon: 'CloudRain',
      colorTheme: '#60a5fa',
      themeName: 'rainy'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [14, 13, 12, 15, 16, 14, 13],
      precipitation: [90, 85, 95, 80, 60, 40, 75],
      windSpeed: [18, 15, 20, 17, 14, 16, 19]
    }
  },
  {
    id: 'south',
    name: 'South',
    city: 'Miami, FL',
    x: 80,
    y: 80,
    latitude: 25.7617,
    longitude: -80.1918,
    current: {
      temp: 31,
      condition: 'Thunderstorm',
      humidity: '80%',
      wind: '22 mph',
      cloudCover: '75%',
      icon: 'CloudLightning',
      colorTheme: '#a78bfa',
      themeName: 'thunder'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [31, 32, 31, 29, 30, 31, 32],
      precipitation: [65, 80, 90, 75, 70, 60, 85],
      windSpeed: [22, 25, 24, 20, 23, 21, 26]
    }
  }
];

// Offline Searchable Database of Extra Locations (Simulated Search Suggestions)
export const searchableLocations = [
  {
    id: 'search-la',
    name: 'Los Angeles',
    city: 'Los Angeles, CA',
    x: 15,
    y: 55,
    latitude: 34.0522,
    longitude: -118.2437,
    current: {
      temp: 26,
      condition: 'Sunny',
      humidity: '50%',
      wind: '7 mph',
      cloudCover: '5%',
      icon: 'Sun',
      colorTheme: '#fcd34d',
      themeName: 'sunny'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [26, 24, 26, 28, 27, 25, 26],
      precipitation: [0, 0, 0, 0, 0, 5, 0],
      windSpeed: [7, 8, 6, 9, 8, 7, 7]
    }
  },
  {
    id: 'search-boston',
    name: 'Boston',
    city: 'Boston, MA',
    x: 84,
    y: 26,
    latitude: 42.3601,
    longitude: -71.0589,
    current: {
      temp: 17,
      condition: 'Cloudy',
      humidity: '68%',
      wind: '14 mph',
      cloudCover: '80%',
      icon: 'Cloud',
      colorTheme: '#cbd5e1',
      themeName: 'windy'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [17, 16, 18, 15, 14, 16, 17],
      precipitation: [10, 15, 20, 30, 10, 5, 15],
      windSpeed: [14, 16, 12, 18, 15, 13, 11]
    }
  },
  {
    id: 'search-austin',
    name: 'Austin',
    city: 'Austin, TX',
    x: 48,
    y: 72,
    latitude: 30.2672,
    longitude: -97.7431,
    current: {
      temp: 29,
      condition: 'Sunny',
      humidity: '55%',
      wind: '10 mph',
      cloudCover: '15%',
      icon: 'Sun',
      colorTheme: '#fcd34d',
      themeName: 'sunny'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [29, 31, 30, 31, 32, 29, 30],
      precipitation: [0, 5, 10, 20, 10, 5, 0],
      windSpeed: [10, 12, 11, 9, 8, 10, 11]
    }
  },
  {
    id: 'search-denver',
    name: 'Denver',
    city: 'Denver, CO',
    x: 38,
    y: 45,
    latitude: 39.7392,
    longitude: -104.9903,
    current: {
      temp: 20,
      condition: 'Sunny',
      humidity: '30%',
      wind: '9 mph',
      cloudCover: '8%',
      icon: 'Sun',
      colorTheme: '#fde047',
      themeName: 'sunny'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [20, 21, 22, 18, 17, 19, 21],
      precipitation: [5, 0, 0, 15, 20, 0, 5],
      windSpeed: [9, 11, 10, 14, 12, 8, 9]
    }
  },
  {
    id: 'search-london',
    name: 'London',
    city: 'London, United Kingdom',
    latitude: 51.5074,
    longitude: -0.1278,
    current: {
      temp: 13,
      condition: 'Rainy',
      humidity: '82%',
      wind: '16 mph',
      cloudCover: '90%',
      icon: 'CloudRain',
      colorTheme: '#60a5fa',
      themeName: 'rainy'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [13, 12, 14, 15, 13, 12, 13],
      precipitation: [85, 90, 70, 60, 80, 75, 90],
      windSpeed: [16, 18, 14, 12, 19, 15, 17]
    }
  },
  {
    id: 'search-tokyo',
    name: 'Tokyo',
    city: 'Tokyo, Japan',
    latitude: 35.6762,
    longitude: 139.6503,
    current: {
      temp: 24,
      condition: 'Sunny',
      humidity: '48%',
      wind: '6 mph',
      cloudCover: '12%',
      icon: 'Sun',
      colorTheme: '#fcd34d',
      themeName: 'sunny'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [24, 23, 24, 26, 26, 23, 24],
      precipitation: [5, 10, 0, 0, 5, 15, 0],
      windSpeed: [6, 7, 5, 8, 6, 7, 6]
    }
  },
  {
    id: 'search-paris',
    name: 'Paris',
    city: 'Paris, France',
    latitude: 48.8566,
    longitude: 2.3522,
    current: {
      temp: 18,
      condition: 'Showers',
      humidity: '75%',
      wind: '11 mph',
      cloudCover: '70%',
      icon: 'CloudDrizzle',
      colorTheme: '#38bdf8',
      themeName: 'showers'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [18, 17, 18, 19, 17, 16, 17],
      precipitation: [60, 50, 40, 30, 55, 65, 50],
      windSpeed: [11, 13, 9, 10, 14, 12, 11]
    }
  }
];

// Mock Location generated for GPS simulation
export const mockGpsLocation = {
  id: 'gps-location',
  name: 'Your Location',
  city: 'Your Location (Denver, CO)',
  x: 38,
  y: 45,
  latitude: 39.7392,
  longitude: -104.9903,
  current: {
    temp: 21,
    condition: 'Sunny',
    humidity: '35%',
    wind: '8 mph',
    cloudCover: '5%',
    icon: 'Sun',
    colorTheme: '#fcd34d',
    themeName: 'sunny'
  },
  forecast: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    temperature: [21, 22, 23, 22, 20, 21, 22],
    precipitation: [0, 5, 0, 10, 5, 0, 0],
    windSpeed: [8, 9, 7, 10, 9, 7, 8]
  }
};
