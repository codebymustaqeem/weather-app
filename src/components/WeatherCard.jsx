import {
  WiHumidity, WiStrongWind, WiBarometer,
  WiSunrise, WiSunset, WiThermometer,
} from "react-icons/wi";
import { FiEye } from "react-icons/fi";

const fmt = (unix) =>
  new Date(unix * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const StatPill = ({ icon, label, value }) => (
  <div style={{
    background: "rgba(255,255,255,0.04)",
    border: "1px solid var(--border)",
    borderRadius: 14,
    padding: "16px 18px",
    display: "flex", flexDirection: "column", gap: 6,
    flex: "1 1 130px",
  }}>
    <div style={{ color: "var(--accent2)", fontSize: "1.5rem" }}>{icon}</div>
    <div style={{ fontSize: "0.7rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.8px" }}>
      {label}
    </div>
    <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>{value}</div>
  </div>
);

export const WeatherCard = ({ data }) => {
  const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  const condition = data.weather[0].description;

  return (
    <div className="fade-up" style={{
      background: "var(--card)",
      border: "1px solid var(--border)",
      borderRadius: 22,
      padding: "32px",
      width: "100%",
      maxWidth: 640,
    }}>
      {/* City + Country */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <h2 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "clamp(1.6rem,4vw,2.2rem)", fontWeight: 700, letterSpacing: "-0.5px" }}>
            {data.name}
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: 2 }}>
            {data.sys.country} · {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </p>
        </div>
        <img src={icon} alt={condition} style={{ width: 72, height: 72, filter: "drop-shadow(0 0 12px rgba(112,66,248,0.4))" }} />
      </div>

      {/* Temp + condition */}
      <div style={{ marginBottom: 28 }}>
        <div style={{
          fontFamily: "Space Grotesk, sans-serif",
          fontSize: "clamp(3.5rem,10vw,5rem)",
          fontWeight: 700,
          lineHeight: 1,
          background: "linear-gradient(135deg,#fff,#a78bfa)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>
          {Math.round(data.main.temp)}°C
        </div>
        <p style={{ color: "var(--muted)", textTransform: "capitalize", marginTop: 6, fontSize: "1rem" }}>
          {condition}
        </p>
        <p style={{ color: "var(--muted2)", fontSize: "0.82rem", marginTop: 4 }}>
          Feels like {Math.round(data.main.feels_like)}°C · High {Math.round(data.main.temp_max)}° · Low {Math.round(data.main.temp_min)}°
        </p>
      </div>

      {/* Stats grid */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
        <StatPill icon={<WiHumidity />}   label="Humidity"    value={`${data.main.humidity}%`} />
        <StatPill icon={<WiStrongWind />} label="Wind"        value={`${Math.round(data.wind.speed * 3.6)} km/h`} />
        <StatPill icon={<WiBarometer />}  label="Pressure"    value={`${data.main.pressure} hPa`} />
        <StatPill icon={<FiEye />}        label="Visibility"  value={`${(data.visibility / 1000).toFixed(1)} km`} />
        <StatPill icon={<WiSunrise />}    label="Sunrise"     value={fmt(data.sys.sunrise)} />
        <StatPill icon={<WiSunset />}     label="Sunset"      value={fmt(data.sys.sunset)} />
      </div>
    </div>
  );
};
