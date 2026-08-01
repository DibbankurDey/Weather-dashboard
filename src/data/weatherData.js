// Global Featured Weather Regions (Default stations across continents)
export const weatherData = [
  {
    id: 'london-uk',
    name: 'London',
    city: 'London, United Kingdom',
    country: 'United Kingdom',
    countryCode: 'GB',
    latitude: 51.5074,
    longitude: -0.1278,
    current: {
      temp: 65,
      feelsLike: 64,
      condition: 'Showers',
      humidity: '72%',
      wind: '11 mph',
      cloudCover: '65%',
      icon: 'CloudDrizzle',
      colorTheme: '#38bdf8',
      themeName: 'showers'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [65, 63, 66, 68, 64, 62, 65],
      tempMax: [68, 66, 70, 72, 67, 65, 68],
      tempMin: [55, 54, 57, 58, 53, 52, 54],
      precipitation: [60, 50, 20, 10, 45, 65, 30],
      windSpeed: [11, 14, 9, 10, 15, 12, 11]
    }
  },
  {
    id: 'tokyo-jp',
    name: 'Tokyo',
    city: 'Tokyo, Japan',
    country: 'Japan',
    countryCode: 'JP',
    latitude: 35.6762,
    longitude: 139.6503,
    current: {
      temp: 78,
      feelsLike: 80,
      condition: 'Clear Sky',
      humidity: '55%',
      wind: '7 mph',
      cloudCover: '15%',
      icon: 'Sun',
      colorTheme: '#fcd34d',
      themeName: 'sunny'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [78, 80, 82, 79, 77, 79, 81],
      tempMax: [82, 85, 87, 83, 81, 83, 85],
      tempMin: [68, 70, 72, 69, 67, 69, 71],
      precipitation: [0, 5, 10, 0, 15, 0, 5],
      windSpeed: [7, 8, 6, 9, 7, 6, 8]
    }
  },
  {
    id: 'newyork-us',
    name: 'New York',
    city: 'New York, NY, United States',
    country: 'United States',
    countryCode: 'US',
    latitude: 40.7128,
    longitude: -74.0060,
    current: {
      temp: 72,
      feelsLike: 73,
      condition: 'Partly Cloudy',
      humidity: '58%',
      wind: '12 mph',
      cloudCover: '40%',
      icon: 'Cloud',
      colorTheme: '#cbd5e1',
      themeName: 'windy'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [72, 74, 71, 69, 73, 76, 75],
      tempMax: [76, 78, 75, 73, 77, 80, 79],
      tempMin: [62, 64, 61, 59, 63, 66, 65],
      precipitation: [10, 20, 50, 15, 5, 0, 25],
      windSpeed: [12, 14, 16, 11, 9, 10, 13]
    }
  },
  {
    id: 'sydney-au',
    name: 'Sydney',
    city: 'Sydney, Australia',
    country: 'Australia',
    countryCode: 'AU',
    latitude: -33.8688,
    longitude: 151.2093,
    current: {
      temp: 62,
      feelsLike: 60,
      condition: 'Sunny',
      humidity: '50%',
      wind: '15 mph',
      cloudCover: '10%',
      icon: 'Sun',
      colorTheme: '#fcd34d',
      themeName: 'sunny'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [62, 64, 67, 65, 63, 61, 64],
      tempMax: [66, 69, 72, 70, 67, 65, 68],
      tempMin: [52, 54, 56, 54, 52, 50, 53],
      precipitation: [5, 0, 0, 10, 20, 5, 0],
      windSpeed: [15, 12, 10, 14, 16, 13, 11]
    }
  },
  {
    id: 'cairo-eg',
    name: 'Cairo',
    city: 'Cairo, Egypt',
    country: 'Egypt',
    countryCode: 'EG',
    latitude: 30.0444,
    longitude: 31.2357,
    current: {
      temp: 92,
      feelsLike: 94,
      condition: 'Clear Sky',
      humidity: '30%',
      wind: '10 mph',
      cloudCover: '0%',
      icon: 'Sun',
      colorTheme: '#fcd34d',
      themeName: 'sunny'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [92, 94, 95, 93, 91, 93, 95],
      tempMax: [97, 99, 100, 98, 96, 98, 100],
      tempMin: [75, 77, 78, 76, 74, 76, 78],
      precipitation: [0, 0, 0, 0, 0, 0, 0],
      windSpeed: [10, 11, 9, 12, 10, 8, 10]
    }
  },
  {
    id: 'saopaulo-br',
    name: 'São Paulo',
    city: 'São Paulo, Brazil',
    country: 'Brazil',
    countryCode: 'BR',
    latitude: -23.5505,
    longitude: -46.6333,
    current: {
      temp: 70,
      feelsLike: 70,
      condition: 'Rain',
      humidity: '82%',
      wind: '9 mph',
      cloudCover: '85%',
      icon: 'CloudRain',
      colorTheme: '#60a5fa',
      themeName: 'rainy'
    },
    forecast: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      temperature: [70, 72, 68, 66, 71, 73, 72],
      tempMax: [74, 76, 72, 70, 75, 77, 76],
      tempMin: [59, 61, 58, 56, 60, 62, 61],
      precipitation: [70, 45, 80, 60, 20, 10, 30],
      windSpeed: [9, 10, 12, 8, 7, 9, 8]
    }
  }
];
