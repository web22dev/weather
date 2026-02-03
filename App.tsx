
import React, { useState, useEffect, useCallback } from 'react';
import { Search, MapPin, Navigation, Wind, Droplets, Thermometer, Cloud, Eye, RefreshCw, Sun, Moon, Languages } from 'lucide-react';
import { fetchWeather, searchLocation } from './services/weatherService';
import { WeatherData, LocationData, Language, Theme } from './types';
import { WEATHER_CODES, getWeatherIcon, TRANSLATIONS } from './constants';
import ForecastChart from './components/ForecastChart';
import DailyForecast from './components/DailyForecast';

const App: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [location, setLocation] = useState<LocationData>({ name: 'Hanoi', latitude: 21.0285, longitude: 105.8542, country: 'Vietnam' });
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<LocationData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [language, setLanguage] = useState<Language>('vi');
  const [theme, setTheme] = useState<Theme>('dark');

  const t = TRANSLATIONS[language];

  const loadWeather = useCallback(async (lat: number, lon: number, name?: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeather(lat, lon);
      setWeather(data);
      if (name) setLocation(prev => ({ ...prev, name, latitude: lat, longitude: lon }));
    } catch (err) {
      setError('Could not fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWeather(location.latitude, location.longitude);
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const results = await searchLocation(searchQuery);
    setSearchResults(results);
  };

  const selectLocation = (loc: LocationData) => {
    setLocation(loc);
    setSearchResults([]);
    setSearchQuery('');
    loadWeather(loc.latitude, loc.longitude, loc.name);
  };

  const getGeolocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          loadWeather(position.coords.latitude, position.coords.longitude, language === 'vi' ? "Vị trí của tôi" : "My Location");
        },
        () => setError("Geolocation access denied.")
      );
    }
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'vi' : 'en');
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  if (loading && !weather) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
        <RefreshCw className="animate-spin mb-4" size={48} />
        <p className="text-xl font-outfit">{t.loading}</p>
      </div>
    );
  }

  const currentInfo = weather ? WEATHER_CODES[weather.current.weatherCode] : null;
  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen transition-all duration-700 pb-12 ${isDark ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] ${isDark ? 'bg-blue-500' : 'bg-blue-200'}`} />
        <div className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] ${isDark ? 'bg-purple-600' : 'bg-purple-200'}`} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-10">
        {/* Header Search & Toggles */}
        <div className="flex flex-col lg:flex-row gap-6 items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500 p-3 rounded-2xl shadow-lg shadow-blue-500/30">
              <Cloud className="text-white" size={28} />
            </div>
            <h1 className="text-3xl font-outfit font-extrabold tracking-tight">SKYCAST <span className="text-blue-500">2026</span></h1>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
             {/* Search */}
            <div className="relative w-full sm:w-80">
              <form onSubmit={handleSearch} className="relative">
                <input 
                  type="text"
                  placeholder={t.searchPlaceholder}
                  className={`w-full border rounded-2xl py-3 px-12 focus:outline-none focus:ring-2 focus:ring-blue-500/50 backdrop-blur-md transition-all ${isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-900'}`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40" size={20} />
                <button 
                  type="button"
                  onClick={getGeolocation}
                  className="absolute right-4 top-1/2 -translate-y-1/2 opacity-40 hover:text-blue-500 transition-colors"
                >
                  <Navigation size={20} />
                </button>
              </form>

              {searchResults.length > 0 && (
                <div className={`absolute top-full left-0 right-0 mt-2 glass-panel rounded-2xl overflow-hidden z-50 shadow-2xl ${!isDark && 'bg-white border-slate-100'}`}>
                  {searchResults.map((loc, idx) => (
                    <button
                      key={idx}
                      onClick={() => selectLocation(loc)}
                      className={`w-full text-left px-6 py-4 hover:bg-black/5 dark:hover:bg-white/10 border-b last:border-0 flex items-center justify-between ${isDark ? 'border-white/5' : 'border-slate-100'}`}
                    >
                      <span className="text-sm">{loc.name}, {loc.country}</span>
                      <MapPin size={14} className="opacity-40" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              {/* Language Toggle */}
              <button 
                onClick={toggleLanguage}
                className={`p-3 rounded-2xl border flex items-center gap-2 transition-all ${isDark ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-white border-slate-200 hover:bg-slate-50'}`}
                title="Toggle Language"
              >
                <Languages size={22} className="text-blue-500" />
                <span className="text-sm font-bold uppercase">{language}</span>
              </button>

              {/* Theme Toggle */}
              <button 
                onClick={toggleTheme}
                className={`p-3 rounded-2xl border transition-all ${isDark ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-white border-slate-200 hover:bg-slate-50'}`}
                title="Toggle Theme"
              >
                {isDark ? <Sun size={22} className="text-yellow-400" /> : <Moon size={22} className="text-indigo-600" />}
              </button>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-3 rounded-2xl mb-6">
            {error}
          </div>
        )}

        {weather && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Weather Card */}
            <div className="lg:col-span-8">
              <div className={`glass-panel rounded-[3rem] p-10 md:p-14 shadow-2xl relative overflow-hidden group ${!isDark && 'bg-white/60 border-white'}`}>
                <div className="flex flex-col md:flex-row justify-between items-start">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 opacity-60 mb-2">
                      <MapPin size={22} />
                      <span className="font-semibold text-lg">{location.name}</span>
                    </div>
                    <h2 className="text-8xl md:text-9xl font-outfit font-extrabold tracking-tighter">
                      {Math.round(weather.current.temperature2m)}°
                    </h2>
                    <p className="text-3xl opacity-80 font-semibold mt-4">{currentInfo?.label[language]}</p>
                    <p className="text-lg opacity-40">{currentInfo?.description[language]}</p>
                  </div>
                  
                  <div className="mt-10 md:mt-0 animate-float">
                    {getWeatherIcon(weather.current.weatherCode, 160)}
                  </div>
                </div>

                {/* Sub Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-14 pt-14 border-t border-black/5 dark:border-white/10">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 opacity-40 text-sm font-bold uppercase tracking-wider">
                      <Wind size={18} /> <span>{t.wind}</span>
                    </div>
                    <p className="text-2xl font-bold">{weather.current.windSpeed10m} <span className="text-sm font-normal opacity-40">km/h</span></p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 opacity-40 text-sm font-bold uppercase tracking-wider">
                      <Droplets size={18} /> <span>{t.humidity}</span>
                    </div>
                    <p className="text-2xl font-bold">{weather.current.relativeHumidity2m}<span className="text-sm font-normal opacity-40">%</span></p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 opacity-40 text-sm font-bold uppercase tracking-wider">
                      <Thermometer size={18} /> <span>{t.apparent}</span>
                    </div>
                    <p className="text-2xl font-bold">{Math.round(weather.current.apparentTemperature)}°</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 opacity-40 text-sm font-bold uppercase tracking-wider">
                      <Eye size={18} /> <span>{t.pressure}</span>
                    </div>
                    <p className="text-2xl font-bold">{weather.current.pressureMsl} <span className="text-sm font-normal opacity-40">hPa</span></p>
                  </div>
                </div>
              </div>

              {/* Chart Section */}
              <div className={`mt-8 glass-panel rounded-[3rem] p-10 ${!isDark && 'bg-white/60 border-white'}`}>
                <div className="flex items-center justify-between mb-4 px-2">
                  <h3 className="text-2xl font-bold">{t.hourlyForecast}</h3>
                  <div className="flex items-center gap-4 opacity-40 text-xs font-bold uppercase tracking-widest">
                    <div className="flex items-center gap-2"><Sun size={16} /> 24-HOUR TREND</div>
                  </div>
                </div>
                <ForecastChart data={weather.hourly} theme={theme} />
              </div>
            </div>

            {/* Side Forecast Card */}
            <div className="lg:col-span-4">
              <div className={`glass-panel rounded-[3rem] p-8 h-full ${!isDark && 'bg-white/60 border-white'}`}>
                <div className="space-y-8">
                  {/* Sun Times */}
                  <div className="flex gap-4">
                    <div className={`flex-1 rounded-[2rem] p-6 flex flex-col items-center justify-center border ${isDark ? 'bg-white/5 border-white/5' : 'bg-white border-slate-100'}`}>
                      <Sun className="text-yellow-400 mb-3" size={32} />
                      <p className="opacity-40 text-xs uppercase tracking-widest font-extrabold mb-1">{t.sunrise}</p>
                      <p className="text-xl font-bold">{new Date(weather.daily.sunrise[0]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                    <div className={`flex-1 rounded-[2rem] p-6 flex flex-col items-center justify-center border ${isDark ? 'bg-white/5 border-white/5' : 'bg-white border-slate-100'}`}>
                      <Moon className="text-indigo-400 mb-3" size={32} />
                      <p className="opacity-40 text-xs uppercase tracking-widest font-extrabold mb-1">{t.sunset}</p>
                      <p className="text-xl font-bold">{new Date(weather.daily.sunset[0]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                  </div>
                  
                  <DailyForecast daily={weather.daily} language={language} t={t} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 mt-16 text-center opacity-30 text-sm font-semibold tracking-wide">
        <p>&copy; 2026 SKYCAST DASHBOARD. HIGH-PRECISION WEATHER ANALYTICS.</p>
      </footer>
    </div>
  );
};

export default App;
