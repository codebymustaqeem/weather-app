import { useWeather } from "./hooks/useWeather";
import { SearchBar } from "./components/SearchBar";
import { WeatherCard } from "./components/WeatherCard";
import { Forecast } from "./components/Forecast";

export default function App() {
  const { weather, forecast, loading, error, fetchWeather, fetchByLocation } = useWeather();

  return (
    <div style={{
      minHeight: "100vh",
      padding: "0 5%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    }}>
      {/* Header */}
      <div style={{ width: "100%", maxWidth: 640, paddingTop: 60, paddingBottom: 40, textAlign: "center" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(112,66,248,0.1)",
          border: "1px solid rgba(112,66,248,0.3)",
          borderRadius: 50, padding: "5px 14px", marginBottom: 20,
        }}>
          <span style={{ width: 7, height: 7, background: "#4ade80", borderRadius: "50%", boxShadow: "0 0 8px #4ade80" }} />
          <span style={{ fontSize: "0.72rem", color: "#a78bfa", fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase" }}>
            Live Weather Data
          </span>
        </div>
        <h1 style={{
          fontFamily: "Space Grotesk, sans-serif",
          fontSize: "clamp(2rem,5vw,3rem)",
          fontWeight: 700,
          letterSpacing: "-1px",
          marginBottom: 10,
        }}>
          Weather<span className="grad-text">Now</span>
        </h1>
        <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginBottom: 28 }}>
          Real-time weather for any city in the world
        </p>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <SearchBar onSearch={fetchWeather} onLocation={fetchByLocation} loading={loading} />
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div style={{ marginTop: 60, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <div className="spinner" />
          <p style={{ color: "var(--muted)", fontSize: "0.88rem" }}>Fetching weather data...</p>
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div style={{
          marginTop: 20, padding: "14px 20px",
          background: "rgba(248,113,113,0.08)",
          border: "1px solid rgba(248,113,113,0.25)",
          borderRadius: 12, color: "#f87171",
          fontSize: "0.88rem", maxWidth: 540, textAlign: "center",
        }}>
          {error}
        </div>
      )}

      {/* Results */}
      {weather && !loading && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, width: "100%", paddingBottom: 60 }}>
          <WeatherCard data={weather} />
          {forecast && <Forecast data={forecast} />}
        </div>
      )}

      {/* Empty state */}
      {!weather && !loading && !error && (
        <div style={{ marginTop: 40, textAlign: "center" }}>
          <div style={{ fontSize: "4rem", marginBottom: 16 }}>🌤️</div>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
            Search a city or use your location to see the weather
          </p>
        </div>
      )}
    </div>
  );
}
