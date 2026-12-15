import React, { useState, useEffect } from 'react';
import { fetchReserveWeather } from '../services/api.js';
import { initialLocations } from '../data/mockData.js';

export default function WeatherWidget() {
  const [selectedLoc, setSelectedLoc] = useState(initialLocations[0]);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadWeather = async (lat, lon) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchReserveWeather(lat, lon);
      setWeather(data);
    } catch (err) {
      setError(err.message || 'Не вдалося отримати дані про погоду.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWeather(selectedLoc.coords.lat, selectedLoc.coords.lon);
  }, [selectedLoc]);

  const handleUseMyGeo = () => {
    if (!navigator.geolocation) {
      setError('Геолокація не підтримується вашим браузером.');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setSelectedLoc({
          id: 999,
          title: 'Ваша поточна геопозиція',
          region: 'Користувач',
          coords: { lat: pos.coords.latitude, lon: pos.coords.longitude }
        });
      },
      () => {
        setLoading(false);
        setError('Доступ до геолокації відхилено користувачем.');
      }
    );
  };

  return (
    <section className="weather-widget" aria-label="Метеомоніторинг заповідників">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2>🌤️ Метеоумови в зонах спостереження (Live API)</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Асинхронне отримання даних для оцінки пожежної небезпеки та умов міграції тварин
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <select
            aria-label="Оберіть заповідник"
            disabled={loading}
            value={selectedLoc.id}
            onChange={(e) => {
              const found = initialLocations.find((l) => l.id === Number(e.target.value));
              if (found) setSelectedLoc(found);
            }}
            style={{ width: 'auto' }}
          >
            {initialLocations.map((loc) => (
              <option key={loc.id} value={loc.id}>{loc.region} — Фотопастка #{loc.id}</option>
            ))}
          </select>

          <button type="button" className="btn btn-primary" disabled={loading} onClick={handleUseMyGeo}>
            📍 Моя геолокація
          </button>
        </div>
      </div>

      <div style={{ marginTop: '16px' }}>
        {loading && <div className="loader" role="status">⏳ Завантаження актуальних даних із метеосервера...</div>}

        {error && !loading && (
          <div className="error-msg" role="alert">⚠️ {error}</div>
        )}

        {weather && !loading && !error && (
          <div>
            <p><strong>Обрана точка:</strong> {selectedLoc.title} ({selectedLoc.coords.lat.toFixed(2)}, {selectedLoc.coords.lon.toFixed(2)})</p>
            <p>
              <strong>Поточна температура:</strong> {weather.current_weather?.temperature}°C |{' '}
              <strong>Швидкість вітру:</strong> {weather.current_weather?.windspeed} км/год
            </p>
            {weather.daily && (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Дата прогнозу</th>
                    <th>Мін. темп. (°C)</th>
                    <th>Макс. темп. (°C)</th>
                    <th>Опади (мм)</th>
                  </tr>
                </thead>
                <tbody>
                  {weather.daily.time.slice(0, 4).map((day, idx) => (
                    <tr key={day}>
                      <td>{day}</td>
                      <td>{weather.daily.temperature_2m_min[idx]}°C</td>
                      <td>{weather.daily.temperature_2m_max[idx]}°C</td>
                      <td>{weather.daily.precipitation_sum[idx]} мм</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
