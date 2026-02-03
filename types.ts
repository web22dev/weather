
export type Language = 'en' | 'vi';
export type Theme = 'light' | 'dark';

export interface WeatherData {
  current: {
    time: string;
    temperature2m: number;
    relativeHumidity2m: number;
    apparentTemperature: number;
    isDay: number;
    precipitation: number;
    weatherCode: number;
    cloudCover: number;
    pressureMsl: number;
    windSpeed10m: number;
  };
  hourly: {
    time: string[];
    temperature2m: number[];
    precipitationProbability: number[];
    weatherCode: number[];
  };
  daily: {
    time: string[];
    weatherCode: number[];
    temperature2mMax: number[];
    temperature2mMin: number[];
    sunrise: string[];
    sunset: string[];
    uvIndexMax: number[];
  };
}

export interface LocationData {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
}

export interface WeatherInfo {
  label: { en: string; vi: string };
  icon: string;
  description: { en: string; vi: string };
  colorClass: string;
}

export interface Translations {
  searchPlaceholder: string;
  hourlyForecast: string;
  sevenDayForecast: string;
  wind: string;
  humidity: string;
  apparent: string;
  pressure: string;
  sunrise: string;
  sunset: string;
  today: string;
  loading: string;
}
