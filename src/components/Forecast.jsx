export const Forecast = ({ data }) => {
  return (
    <div className="fade-up" style={{
      background: "var(--card)",
      border: "1px solid var(--border)",
      borderRadius: 22,
      padding: "24px 28px",
      width: "100%",
      maxWidth: 640,
    }}>
      <h3 style={{
        fontFamily: "Space Grotesk, sans-serif",
        fontWeight: 600,
        fontSize: "0.85rem",
        letterSpacing: "1.5px",
        textTransform: "uppercase",
        color: "var(--muted)",
        marginBottom: 18,
      }}>
        5-Day Forecast
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {data.map((day) => {
          const date = new Date(day.dt * 1000);
          const name = date.toLocaleDateString("en-US", { weekday: "short" });
          const icon = `https://openweathermap.org/img/wn/${day.weather[0].icon}.png`;
          return (
            <div key={day.dt} style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 14px",
              borderRadius: 12,
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.05)",
              gap: 12,
            }}>
              <span style={{ width: 42, fontWeight: 600, fontSize: "0.88rem" }}>{name}</span>
              <img src={icon} alt="" style={{ width: 32, height: 32 }} />
              <span style={{ flex: 1, color: "var(--muted)", fontSize: "0.82rem", textTransform: "capitalize" }}>
                {day.weather[0].description}
              </span>
              <div style={{ display: "flex", gap: 10, fontSize: "0.85rem" }}>
                <span style={{ fontWeight: 600 }}>{Math.round(day.main.temp_max)}°</span>
                <span style={{ color: "var(--muted)" }}>{Math.round(day.main.temp_min)}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
