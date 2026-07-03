import { useState, useCallback } from "react";
import axios from "axios";

// ─── HOW TO GET YOUR FREE API KEY ─────────────────────────────────────────
// 1. Go to https://openweathermap.org/api
// 2. Sign up for a free account
// 3. Go to API keys tab → copy your key
// 4. Replace the string below with your key
// Free tier: 60 calls/min, current weather + 5-day forecast — more than enough
const API_KEY = "074641a45a5411bf53a09f06cd36608f";
const BASE    = "https://api.openweathermap.org/data/2.5";

export const useWeather = () => {
  const [weather,  setWeather]  = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  const fetchWeather = useCallback(async (city) => {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    setWeather(null);
    setForecast(null);

    try {
      const [cur, fore] = await Promise.all([
        axios.get(`${BASE}/weather?q=${city}&appid=${API_KEY}&units=metric`),
        axios.get(`${BASE}/forecast?q=${city}&appid=${API_KEY}&units=metric`),
      ]);
      setWeather(cur.data);

      // Get one reading per day (at noon)
      const daily = fore.data.list.filter((r) =>
        r.dt_txt.includes("12:00:00")
      ).slice(0, 5);
      setForecast(daily);
    } catch (err) {
      if (err.response?.status === 404) {
        setError("City not found. Please check the spelling and try again.");
      } else if (err.response?.status === 401) {
        setError("Invalid API key. Please add your OpenWeatherMap API key in src/hooks/useWeather.js");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchByLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    setLoading(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const [cur, fore] = await Promise.all([
            axios.get(`${BASE}/weather?lat=${coords.latitude}&lon=${coords.longitude}&appid=${API_KEY}&units=metric`),
            axios.get(`${BASE}/forecast?lat=${coords.latitude}&lon=${coords.longitude}&appid=${API_KEY}&units=metric`),
          ]);
          setWeather(cur.data);
          const daily = fore.data.list.filter((r) =>
            r.dt_txt.includes("12:00:00")
          ).slice(0, 5);
          setForecast(daily);
        } catch {
          setError("Could not fetch weather for your location.");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Location access denied.");
        setLoading(false);
      }
    );
  }, []);

  return { weather, forecast, loading, error, fetchWeather, fetchByLocation };
};
