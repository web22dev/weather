
import React from 'react';
import { getWeatherIcon } from '../constants';
import { Language, Translations } from '../types';

interface DailyForecastProps {
  daily: {
    time: string[];
    weatherCode: number[];
    temperature2mMax: number[];
    temperature2mMin: number[];
  };
  language: Language;
  t: Translations;
}

const DailyForecast: React.FC<DailyForecastProps> = ({ daily, language, t }) => {
  const locale = language === 'en' ? 'en-US' : 'vi-VN';
  
  return (
    <div className="mt-8 space-y-4">
      <h3 className="text-xl font-semibold px-2">{t.sevenDayForecast}</h3>
      <div className="grid grid-cols-1 gap-3">
        {daily.time.map((time, index) => {
          const date = new Date(time);
          const isToday = index === 0;
          
          return (
            <div 
              key={time} 
              className="glass-panel rounded-2xl p-4 flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <div className="w-1/3">
                <p className="font-medium">
                  {isToday ? t.today : date.toLocaleDateString(locale, { weekday: 'long' })}
                </p>
                <p className="opacity-40 text-sm">
                  {date.toLocaleDateString(locale, { month: 'short', day: 'numeric' })}
                </p>
              </div>
              
              <div className="flex items-center gap-3 w-1/3 justify-center">
                {getWeatherIcon(daily.weatherCode[index], 28)}
              </div>
              
              <div className="w-1/3 flex justify-end items-center gap-4">
                <div className="text-right">
                  <span className="font-bold text-lg">{Math.round(daily.temperature2mMax[index])}°</span>
                  <span className="opacity-40 ml-2">{Math.round(daily.temperature2mMin[index])}°</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DailyForecast;
