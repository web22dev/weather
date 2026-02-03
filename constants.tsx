
import React from 'react';
import { 
  Sun, Cloud, CloudRain, CloudLightning, 
  CloudSnow, CloudFog, CloudDrizzle, SunDim
} from 'lucide-react';
import { WeatherInfo, Language, Translations } from './types';

export const WEATHER_CODES: Record<number, WeatherInfo> = {
  0: { label: { en: 'Clear Sky', vi: 'Trời quang' }, icon: 'Sun', description: { en: 'Clear sky', vi: 'Trời quang đãng' }, colorClass: 'text-yellow-400' },
  1: { label: { en: 'Mainly Clear', vi: 'Nắng nhẹ' }, icon: 'SunDim', description: { en: 'Mainly clear', vi: 'Ít mây, trời nắng' }, colorClass: 'text-yellow-200' },
  2: { label: { en: 'Partly Cloudy', vi: 'Mây rải rác' }, icon: 'Cloud', description: { en: 'Partly cloudy', vi: 'Mây rải rác' }, colorClass: 'text-gray-300' },
  3: { label: { en: 'Overcast', vi: 'Nhiều mây' }, icon: 'Cloud', description: { en: 'Overcast', vi: 'Trời âm u' }, colorClass: 'text-gray-400' },
  45: { label: { en: 'Fog', vi: 'Sương mù' }, icon: 'CloudFog', description: { en: 'Fog', vi: 'Sương mù dày' }, colorClass: 'text-gray-200' },
  48: { label: { en: 'Rime Fog', vi: 'Sương muối' }, icon: 'CloudFog', description: { en: 'Depositing rime fog', vi: 'Sương muối kết tinh' }, colorClass: 'text-gray-200' },
  51: { label: { en: 'Light Drizzle', vi: 'Mưa phùn nhẹ' }, icon: 'CloudDrizzle', description: { en: 'Light drizzle', vi: 'Mưa phùn nhỏ' }, colorClass: 'text-blue-200' },
  53: { label: { en: 'Moderate Drizzle', vi: 'Mưa phùn' }, icon: 'CloudDrizzle', description: { en: 'Moderate drizzle', vi: 'Mưa phùn vừa' }, colorClass: 'text-blue-300' },
  55: { label: { en: 'Dense Drizzle', vi: 'Mưa phùn dày' }, icon: 'CloudDrizzle', description: { en: 'Dense drizzle', vi: 'Mưa phùn rất dày' }, colorClass: 'text-blue-400' },
  61: { label: { en: 'Slight Rain', vi: 'Mưa nhỏ' }, icon: 'CloudRain', description: { en: 'Slight rain', vi: 'Mưa nhẹ' }, colorClass: 'text-blue-300' },
  63: { label: { en: 'Moderate Rain', vi: 'Mưa vừa' }, icon: 'CloudRain', description: { en: 'Moderate rain', vi: 'Mưa rào vừa' }, colorClass: 'text-blue-500' },
  65: { label: { en: 'Heavy Rain', vi: 'Mưa to' }, icon: 'CloudRain', description: { en: 'Heavy rain', vi: 'Mưa rất to' }, colorClass: 'text-blue-700' },
  71: { label: { en: 'Slight Snow', vi: 'Tuyết nhẹ' }, icon: 'CloudSnow', description: { en: 'Slight snow', vi: 'Tuyết rơi nhẹ' }, colorClass: 'text-white' },
  73: { label: { en: 'Moderate Snow', vi: 'Tuyết vừa' }, icon: 'CloudSnow', description: { en: 'Moderate snow', vi: 'Tuyết rơi vừa' }, colorClass: 'text-white' },
  75: { label: { en: 'Heavy Snow', vi: 'Tuyết dày' }, icon: 'CloudSnow', description: { en: 'Heavy snow', vi: 'Tuyết rơi dày' }, colorClass: 'text-white' },
  95: { label: { en: 'Thunderstorm', vi: 'Giông sét' }, icon: 'CloudLightning', description: { en: 'Thunderstorm', vi: 'Giông bão kèm sét' }, colorClass: 'text-purple-400' },
};

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    searchPlaceholder: 'Search city...',
    hourlyForecast: 'Hourly Forecast',
    sevenDayForecast: '7-Day Forecast',
    wind: 'Wind',
    humidity: 'Humidity',
    apparent: 'Apparent',
    pressure: 'Pressure',
    sunrise: 'Sunrise',
    sunset: 'Sunset',
    today: 'Today',
    loading: 'Loading SkyCast 2026...',
  },
  vi: {
    searchPlaceholder: 'Tìm thành phố...',
    hourlyForecast: 'Dự báo theo giờ',
    sevenDayForecast: 'Dự báo 7 ngày',
    wind: 'Tốc độ gió',
    humidity: 'Độ ẩm',
    apparent: 'Cảm giác',
    pressure: 'Áp suất',
    sunrise: 'Bình minh',
    sunset: 'Hoàng hôn',
    today: 'Hôm nay',
    loading: 'Đang tải SkyCast 2026...',
  }
};

export const getWeatherIcon = (code: number, size = 24) => {
  const info = WEATHER_CODES[code] || WEATHER_CODES[0];
  switch (info.icon) {
    case 'Sun': return <Sun size={size} className={info.colorClass} />;
    case 'SunDim': return <SunDim size={size} className={info.colorClass} />;
    case 'Cloud': return <Cloud size={size} className={info.colorClass} />;
    case 'CloudRain': return <CloudRain size={size} className={info.colorClass} />;
    case 'CloudLightning': return <CloudLightning size={size} className={info.colorClass} />;
    case 'CloudSnow': return <CloudSnow size={size} className={info.colorClass} />;
    case 'CloudFog': return <CloudFog size={size} className={info.colorClass} />;
    case 'CloudDrizzle': return <CloudDrizzle size={size} className={info.colorClass} />;
    default: return <Sun size={size} className={info.colorClass} />;
  }
};
