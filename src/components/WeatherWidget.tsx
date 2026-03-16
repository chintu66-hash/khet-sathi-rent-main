import { useState, useCallback, useEffect } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  Sun, Cloud, CloudRain, CloudSnow, CloudLightning, CloudDrizzle, Wind, Droplets,
  Search, MapPin, X, Navigation, Loader2, Thermometer, Eye, Tractor, Sprout, Wheat,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';

const API_KEY = '1bcb230cfedb1ae7630a1a51347cc972';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// ── Types ──────────────────────────────────────────────────
interface WeatherData {
  location: string;
  temp: number;
  feelsLike: number;
  condition: string;
  conditionDesc: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  rainProb: number;
  visibility: number;
  pressure: number;
}

interface ForecastDay {
  day: string;
  date: string;
  tempMax: number;
  tempMin: number;
  condition: string;
  icon: string;
  rainProb: number;
}

// ── Map OWM icon codes to our icon names ─────────────────
function mapOWMIcon(iconCode: string): string {
  const id = iconCode.slice(0, 2);
  switch (id) {
    case '01': return 'sun';
    case '02': return 'cloud';
    case '03': case '04': return 'cloud';
    case '09': return 'drizzle';
    case '10': return 'rain';
    case '11': return 'thunder';
    case '13': return 'snow';
    default: return 'cloud';
  }
}

// ── Parse current weather from OWM response ──────────────
function parseCurrentWeather(data: any): WeatherData {
  return {
    location: `${data.name}${data.sys?.country ? ', ' + data.sys.country : ''}`,
    temp: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    condition: data.weather[0].main,
    conditionDesc: data.weather[0].description,
    icon: mapOWMIcon(data.weather[0].icon),
    humidity: data.main.humidity,
    windSpeed: Math.round(data.wind.speed * 3.6), // m/s to km/h
    rainProb: data.clouds?.all || 0,
    visibility: data.visibility ? Math.round(data.visibility / 1000) : 10,
    pressure: data.main.pressure,
  };
}

// ── Parse 5-day forecast from OWM response ───────────────
function parseForecast(data: any): ForecastDay[] {
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dailyMap: Record<string, { temps: number[]; icons: string[]; pops: number[]; conditions: string[] }> = {};

  data.list.forEach((item: any) => {
    const date = item.dt_txt.split(' ')[0];
    if (!dailyMap[date]) {
      dailyMap[date] = { temps: [], icons: [], pops: [], conditions: [] };
    }
    dailyMap[date].temps.push(item.main.temp);
    dailyMap[date].icons.push(item.weather[0].icon);
    dailyMap[date].pops.push((item.pop || 0) * 100);
    dailyMap[date].conditions.push(item.weather[0].main);
  });

  const today = new Date().toISOString().split('T')[0];
  return Object.entries(dailyMap)
    .filter(([date]) => date !== today)
    .slice(0, 5)
    .map(([date, vals]) => {
      const d = new Date(date);
      // Pick most common icon (noon-ish)
      const midIcon = vals.icons[Math.floor(vals.icons.length / 2)];
      const midCondition = vals.conditions[Math.floor(vals.conditions.length / 2)];
      return {
        day: dayNames[d.getDay()],
        date,
        tempMax: Math.round(Math.max(...vals.temps)),
        tempMin: Math.round(Math.min(...vals.temps)),
        condition: midCondition,
        icon: mapOWMIcon(midIcon),
        rainProb: Math.round(Math.max(...vals.pops)),
      };
    });
}

// ── Fetch weather by city name ───────────────────────────
async function fetchWeatherByCity(city: string): Promise<{ weather: WeatherData; forecast: ForecastDay[] }> {
  const [currentRes, forecastRes] = await Promise.all([
    fetch(`${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`),
    fetch(`${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`),
  ]);
  if (!currentRes.ok) throw new Error('City not found');
  const currentData = await currentRes.json();
  const forecastData = await forecastRes.json();
  return { weather: parseCurrentWeather(currentData), forecast: parseForecast(forecastData) };
}

// ── Fetch weather by coordinates ─────────────────────────
async function fetchWeatherByCoords(lat: number, lon: number): Promise<{ weather: WeatherData; forecast: ForecastDay[] }> {
  const [currentRes, forecastRes] = await Promise.all([
    fetch(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`),
    fetch(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`),
  ]);
  if (!currentRes.ok) throw new Error('Location not found');
  const currentData = await currentRes.json();
  const forecastData = await forecastRes.json();
  return { weather: parseCurrentWeather(currentData), forecast: parseForecast(forecastData) };
}

// ── Weather icon helper ──────────────────────────────────
function WeatherIcon({ icon, className }: { icon: string; className?: string }) {
  const cls = className || 'h-8 w-8';
  switch (icon) {
    case 'sun': return <Sun className={`${cls} text-accent`} />;
    case 'rain': return <CloudRain className={`${cls} text-primary`} />;
    case 'drizzle': return <CloudDrizzle className={`${cls} text-primary`} />;
    case 'snow': return <CloudSnow className={`${cls} text-blue-400`} />;
    case 'thunder': return <CloudLightning className={`${cls} text-accent`} />;
    default: return <Cloud className={`${cls} text-muted-foreground`} />;
  }
}

// ── Smart farming suggestion with equipment recommendations ──
interface FarmingSuggestion {
  message: string;
  emoji: string;
  equipment: string[];
  notRecommended: string[];
  severity: 'good' | 'caution' | 'warning';
}

function getSmartFarmingSuggestion(weather: WeatherData, forecast: ForecastDay[], t: (k: string) => string): FarmingSuggestion {
  const tomorrowRain = forecast.length > 0 ? forecast[0].rainProb : 0;
  const rain = weather.rainProb;
  const temp = weather.temp;
  const humidity = weather.humidity;
  const wind = weather.windSpeed;
  const condLower = weather.condition.toLowerCase();

  // Heavy rain or thunderstorm
  if (condLower.includes('rain') && rain > 70 || condLower.includes('thunder')) {
    return {
      message: t('weather.adviceRain'),
      emoji: '🌧️',
      equipment: [],
      notRecommended: [t('ai.harvesting'), t('ai.ploughing'), t('ai.spraying')],
      severity: 'warning',
    };
  }

  // Tomorrow heavy rain
  if (tomorrowRain > 70) {
    return {
      message: t('weather.adviceRainTomorrow'),
      emoji: '⛈️',
      equipment: [t('weather.indoorWork')],
      notRecommended: [t('ai.harvesting')],
      severity: 'caution',
    };
  }

  // Very hot
  if (temp > 38) {
    return {
      message: t('weather.adviceHot'),
      emoji: '🔥',
      equipment: ['Water Pump', 'Sprayer'],
      notRecommended: [t('ai.ploughing')],
      severity: 'caution',
    };
  }

  // Strong wind
  if (wind > 25) {
    return {
      message: t('weather.adviceWindy'),
      emoji: '💨',
      equipment: [],
      notRecommended: [t('ai.spraying'), 'Fertilizer Spreader'],
      severity: 'caution',
    };
  }

  // Light rain expected
  if ((condLower.includes('drizzle') || (rain > 30 && rain <= 70))) {
    return {
      message: t('weather.adviceLightRain') || 'Light rain expected. Good time for sowing seeds.',
      emoji: '🌦️',
      equipment: ['Seed Drill', 'Seeder'],
      notRecommended: [t('ai.harvesting')],
      severity: 'caution',
    };
  }

  // Good moisture / humidity conditions
  if (humidity > 60 && humidity <= 80 && temp >= 20 && temp <= 32) {
    return {
      message: t('weather.adviceMoisture') || 'Good soil moisture conditions for ploughing and cultivation.',
      emoji: '🌾',
      equipment: ['Plough', 'Disc Harrow', 'Power Tiller', 'Rotavator', 'Soil Cultivator'],
      notRecommended: [],
      severity: 'good',
    };
  }

  // High humidity - monitor irrigation
  if (humidity > 80) {
    return {
      message: t('weather.adviceHighHumidity') || 'High humidity detected. Monitor irrigation and avoid over-watering.',
      emoji: '💧',
      equipment: ['Water Pump', 'Sprayer'],
      notRecommended: [],
      severity: 'caution',
    };
  }

  // Sunny and good temp range
  if ((condLower.includes('sun') || condLower.includes('clear')) && temp >= 20 && temp <= 35) {
    return {
      message: t('weather.adviceSunny'),
      emoji: '🌞',
      equipment: ['Tractor', 'Rotavator', 'Cultivator', 'Harvester', 'Disc Harrow'],
      notRecommended: [],
      severity: 'good',
    };
  }

  // General good
  return {
    message: t('weather.adviceGeneral'),
    emoji: '🌱',
    equipment: ['Tractor', 'Rotavator'],
    notRecommended: [],
    severity: 'good',
  };
}

// ── Default fallback data ────────────────────────────────
const defaultWeather: WeatherData = {
  location: 'Bangalore, IN',
  temp: 28, feelsLike: 30, condition: 'Partly Cloudy', conditionDesc: 'Partly cloudy skies',
  icon: 'cloud', humidity: 55, windSpeed: 14, rainProb: 20, visibility: 8, pressure: 1012,
};
const defaultForecast: ForecastDay[] = [];

// ── Compact widget for sidebar / dashboard ───────────────
export const WeatherWidget = () => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [weather, setWeather] = useState<WeatherData>(defaultWeather);
  const [forecast, setForecast] = useState<ForecastDay[]>(defaultForecast);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Load default city on mount
  useEffect(() => {
    fetchWeatherByCity('Bangalore')
      .then(d => { setWeather(d.weather); setForecast(d.forecast); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = useCallback(async () => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    try {
      const d = await fetchWeatherByCity(searchQuery.trim());
      setWeather(d.weather);
      setForecast(d.forecast);
    } catch {
      toast({ title: t('weather.gpsError'), description: 'City not found. Try another name.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  }, [searchQuery, t, toast]);

  const handleGPS = useCallback(async () => {
    setLoading(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            const d = await fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
            setWeather(d.weather);
            setForecast(d.forecast);
            setSearchQuery('');
            toast({ title: t('weather.gpsSuccess'), description: t('weather.gpsLoaded') });
          } catch {
            toast({ title: t('weather.gpsError'), description: t('weather.gpsErrorDesc'), variant: 'destructive' });
          } finally {
            setLoading(false);
          }
        },
        () => {
          setLoading(false);
          toast({ title: t('weather.gpsError'), description: t('weather.gpsErrorDesc'), variant: 'destructive' });
        }
      );
    } else {
      setLoading(false);
    }
  }, [t, toast]);

  const suggestion = getSmartFarmingSuggestion(weather, forecast, t);

  return (
    <div className="rounded-2xl border-2 border-border bg-card p-5">
      <h3 className="mb-3 font-display text-lg font-bold text-foreground">{t('weather.title')}</h3>

      {/* Location Search */}
      <div className="mb-4 flex gap-2">
        <div className="relative flex-1">
          <MapPin className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
            placeholder={t('weather.searchPlaceholder')}
            className="w-full rounded-lg border border-border bg-background py-2.5 pl-9 pr-8 text-sm text-foreground outline-none focus:border-primary"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2">
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
        </div>
        <button onClick={handleSearch} className="rounded-lg bg-primary px-3 py-2.5 text-primary-foreground">
          <Search className="h-4 w-4" />
        </button>
      </div>

      <button onClick={handleGPS} className="mb-4 flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-muted py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-border">
        <Navigation className="h-4 w-4 text-primary" />
        {t('weather.useMyLocation')}
      </button>

      {loading ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div key={weather.location} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="mb-3 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              <span>{weather.location}</span>
            </div>

            <div className="flex items-center gap-4">
              <WeatherIcon icon={weather.icon} className="h-14 w-14" />
              <div>
                <p className="font-display text-4xl font-bold text-foreground">{weather.temp}°C</p>
                <p className="text-sm text-muted-foreground">{weather.condition}</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="flex flex-col items-center rounded-xl bg-muted p-2.5">
                <CloudRain className="h-4 w-4 text-primary" />
                <span className="mt-1 text-xs text-muted-foreground">{t('weather.rain')}</span>
                <span className="text-sm font-bold text-foreground">{weather.rainProb}%</span>
              </div>
              <div className="flex flex-col items-center rounded-xl bg-muted p-2.5">
                <Droplets className="h-4 w-4 text-primary" />
                <span className="mt-1 text-xs text-muted-foreground">{t('weather.humidity')}</span>
                <span className="text-sm font-bold text-foreground">{weather.humidity}%</span>
              </div>
              <div className="flex flex-col items-center rounded-xl bg-muted p-2.5">
                <Wind className="h-4 w-4 text-primary" />
                <span className="mt-1 text-xs text-muted-foreground">{t('weather.wind')}</span>
                <span className="text-sm font-bold text-foreground">{weather.windSpeed} km/h</span>
              </div>
            </div>

            {forecast.length > 0 && (
              <div className="mt-4">
                <p className="mb-2 text-xs font-medium text-muted-foreground">{t('weather.forecast7day')}</p>
                <div className="flex gap-1.5 overflow-x-auto pb-1">
                  {forecast.map((d, i) => (
                    <div key={i} className="flex min-w-[52px] flex-col items-center rounded-lg bg-muted p-2">
                      <span className="text-xs text-muted-foreground">{d.day}</span>
                      <WeatherIcon icon={d.icon} className="my-1 h-4 w-4" />
                      <span className="text-xs font-bold text-foreground">{d.tempMax}°</span>
                      <span className="text-xs text-muted-foreground">{d.tempMin}°</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Smart farming suggestion */}
            <div className={`mt-4 rounded-xl p-3 ${
              suggestion.severity === 'warning' ? 'bg-destructive/10' :
              suggestion.severity === 'caution' ? 'bg-accent/10' : 'bg-primary/10'
            }`}>
              <p className="text-xs font-medium text-primary">{suggestion.emoji} {t('weather.smartAdvice')}</p>
              <p className="mt-1 text-sm text-foreground">{suggestion.message}</p>
              {suggestion.equipment.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {suggestion.equipment.slice(0, 3).map(eq => (
                    <span key={eq} className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">✅ {eq}</span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

// ── Full Weather Page Component ──────────────────────────
export const WeatherPage = () => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [weather, setWeather] = useState<WeatherData>(defaultWeather);
  const [forecast, setForecast] = useState<ForecastDay[]>(defaultForecast);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchWeatherByCity('Bangalore')
      .then(d => { setWeather(d.weather); setForecast(d.forecast); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = useCallback(async () => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    try {
      const d = await fetchWeatherByCity(searchQuery.trim());
      setWeather(d.weather);
      setForecast(d.forecast);
    } catch {
      toast({ title: t('weather.gpsError'), description: 'City not found. Try another name.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  }, [searchQuery, t, toast]);

  const handleGPS = useCallback(async () => {
    setLoading(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            const d = await fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
            setWeather(d.weather);
            setForecast(d.forecast);
            setSearchQuery('');
            toast({ title: t('weather.gpsSuccess'), description: t('weather.gpsLoaded') });
          } catch {
            toast({ title: t('weather.gpsError'), description: t('weather.gpsErrorDesc'), variant: 'destructive' });
          } finally {
            setLoading(false);
          }
        },
        () => {
          setLoading(false);
          toast({ title: t('weather.gpsError'), description: t('weather.gpsErrorDesc'), variant: 'destructive' });
        }
      );
    } else {
      setLoading(false);
    }
  }, [t, toast]);

  const suggestion = getSmartFarmingSuggestion(weather, forecast, t);
  const popularCities = ['Bangalore', 'Mandya', 'Mysore', 'Delhi', 'Hubli', 'Raichur', 'Mumbai', 'Chennai'];

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-6">
        <h1 className="font-display text-3xl font-bold text-foreground">{t('weather.pageTitle')}</h1>
        <p className="mt-1 text-muted-foreground">{t('weather.pageSubtitle')}</p>

        {/* Search Bar */}
        <div className="mt-6 flex gap-3">
          <div className="relative flex-1">
            <MapPin className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder={t('weather.searchPlaceholder')}
              className="w-full rounded-xl border-2 border-border bg-card py-4 pl-12 pr-10 text-lg text-foreground outline-none focus:border-primary"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                <X className="h-5 w-5 text-muted-foreground" />
              </button>
            )}
          </div>
          <button onClick={handleSearch} className="flex items-center gap-2 rounded-xl bg-primary px-6 py-4 text-lg font-bold text-primary-foreground">
            <Search className="h-5 w-5" />
            {t('weather.searchBtn')}
          </button>
        </div>

        {/* GPS + popular cities */}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button onClick={handleGPS} className="flex items-center gap-2 rounded-full border-2 border-primary bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/20">
            <Navigation className="h-4 w-4" />
            {t('weather.useMyLocation')}
          </button>
          <span className="text-sm text-muted-foreground">{t('weather.popularCities')}:</span>
          {popularCities.map(city => (
            <button
              key={city}
              onClick={async () => {
                setSearchQuery(city);
                setLoading(true);
                try {
                  const d = await fetchWeatherByCity(city);
                  setWeather(d.weather);
                  setForecast(d.forecast);
                } catch {} finally { setLoading(false); }
              }}
              className="rounded-full bg-muted px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-border"
            >
              {city}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="mt-12 flex items-center justify-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div key={weather.location} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-8">
              {/* Current Weather Card */}
              <div className="rounded-3xl border-2 border-border bg-card p-6 sm:p-8">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span className="font-medium">{weather.location}</span>
                </div>

                <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-6">
                    <WeatherIcon icon={weather.icon} className="h-20 w-20 sm:h-24 sm:w-24" />
                    <div>
                      <p className="font-display text-6xl font-bold text-foreground sm:text-7xl">{weather.temp}°C</p>
                      <p className="mt-1 text-lg capitalize text-muted-foreground">{weather.conditionDesc}</p>
                      <p className="text-sm text-muted-foreground">{t('weather.feelsLike')} {weather.feelsLike}°C</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:gap-2">
                    <div className="flex items-center gap-2">
                      <CloudRain className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{t('weather.rain')}:</span>
                      <span className="text-sm font-bold text-foreground">{weather.rainProb}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Droplets className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{t('weather.humidity')}:</span>
                      <span className="text-sm font-bold text-foreground">{weather.humidity}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Wind className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{t('weather.wind')}:</span>
                      <span className="text-sm font-bold text-foreground">{weather.windSpeed} km/h</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{t('weather.visibility')}:</span>
                      <span className="text-sm font-bold text-foreground">{weather.visibility} km</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Thermometer className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{t('weather.pressure')}:</span>
                      <span className="text-sm font-bold text-foreground">{weather.pressure} hPa</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 5-Day Forecast */}
              {forecast.length > 0 && (
                <div className="mt-6">
                  <h2 className="mb-4 font-display text-xl font-bold text-foreground">{t('weather.forecast7day')}</h2>
                  <div className="grid grid-cols-5 gap-2 sm:gap-3">
                    {forecast.map((d, i) => (
                      <motion.div
                        key={d.date}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex flex-col items-center rounded-2xl border-2 border-border bg-card p-3 sm:p-4"
                      >
                        <span className="text-sm font-medium text-muted-foreground">{d.day}</span>
                        <WeatherIcon icon={d.icon} className="my-2 h-8 w-8" />
                        <span className="font-display text-lg font-bold text-foreground">{d.tempMax}°</span>
                        <span className="text-sm text-muted-foreground">{d.tempMin}°</span>
                        <div className="mt-2 flex items-center gap-1">
                          <CloudRain className="h-3 w-3 text-primary" />
                          <span className="text-xs text-muted-foreground">{d.rainProb}%</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Smart Farming Suggestion - Enhanced */}
              <div className={`mt-6 rounded-2xl border-2 p-6 ${
                suggestion.severity === 'warning' ? 'border-destructive/30 bg-destructive/5' :
                suggestion.severity === 'caution' ? 'border-accent/30 bg-accent/5' :
                'border-primary/30 bg-primary/5'
              }`}>
                <div className="flex items-center gap-3">
                  <div className={`rounded-xl p-2.5 ${
                    suggestion.severity === 'warning' ? 'bg-destructive/20' :
                    suggestion.severity === 'caution' ? 'bg-accent/20' : 'bg-primary/20'
                  }`}>
                    <span className="text-2xl">{suggestion.emoji}</span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground">{t('weather.smartAdvice')}</h3>
                    <p className="text-sm text-muted-foreground">{t('weather.smartAdviceSubtitle')}</p>
                  </div>
                </div>
                <p className="mt-3 text-base text-foreground">{suggestion.message}</p>

                {/* Equipment recommendations */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {suggestion.equipment.map(eq => (
                    <span key={eq} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      ✅ {t('weather.recommended')}: {eq}
                    </span>
                  ))}
                  {suggestion.notRecommended.map(eq => (
                    <span key={eq} className="rounded-full bg-destructive/10 px-3 py-1 text-xs font-medium text-destructive">
                      ⚠️ {t('weather.notRecommended')}: {eq}
                    </span>
                  ))}
                </div>

                {/* Quick weather rules */}
                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <div className={`rounded-xl p-3 ${weather.rainProb > 70 ? 'bg-destructive/10' : weather.rainProb > 30 ? 'bg-accent/10' : 'bg-primary/10'}`}>
                    <p className="text-xs font-medium text-muted-foreground">🌧️ {t('weather.rain')}</p>
                    <p className="text-sm font-bold text-foreground">{weather.rainProb}%</p>
                    <p className="text-xs text-muted-foreground">
                      {weather.rainProb > 70 ? 'Avoid harvesting' : weather.rainProb > 30 ? 'Plan indoor backup' : 'Good for field work'}
                    </p>
                  </div>
                  <div className={`rounded-xl p-3 ${weather.temp > 38 || weather.temp < 10 ? 'bg-destructive/10' : 'bg-primary/10'}`}>
                    <p className="text-xs font-medium text-muted-foreground">🌡️ {t('weather.temperature')}</p>
                    <p className="text-sm font-bold text-foreground">{weather.temp}°C</p>
                    <p className="text-xs text-muted-foreground">
                      {weather.temp >= 20 && weather.temp <= 32 ? 'Ideal for field work' : weather.temp > 38 ? 'Too hot for heavy work' : 'Cold conditions'}
                    </p>
                  </div>
                  <div className={`rounded-xl p-3 ${weather.humidity > 80 ? 'bg-accent/10' : 'bg-primary/10'}`}>
                    <p className="text-xs font-medium text-muted-foreground">💧 {t('weather.humidity')}</p>
                    <p className="text-sm font-bold text-foreground">{weather.humidity}%</p>
                    <p className="text-xs text-muted-foreground">
                      {weather.humidity > 80 ? 'Monitor irrigation' : weather.humidity > 60 ? 'Good soil moisture' : 'May need irrigation'}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};
