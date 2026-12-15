import React from 'react';
import { Link } from 'react-router-dom';
import { initialLocations } from '../data/mockData.js';
import WeatherWidget from '../components/WeatherWidget.jsx';

export default function HomePage() {
  return (
    <main className="container">
      {/* Головний банер (за ескізом Лаб №1) */}
      <section className="hero-section">
        <span className="floating-badge">● 3 камери в ефірі</span>
        <h1>Збережемо дику природу разом!</h1>
        <p>
          Інтерактивна платформа моніторингу екосистем, онлайн-спостереження через фотопастки
          та оперативного реагування волонтерів на екологічні загрози.
        </p>
        <div>
          <Link to="/catalog" className="btn btn-light">Дослідити мапу та стріми</Link>
          <Link to="/cabinet" className="btn btn-primary">Повідомити про проблему</Link>
        </div>
      </section>

      {/* Останні спостереження та звіти (3 картки в ряд) */}
      <section aria-labelledby="latest-heading">
        <h2 id="latest-heading">Останні спостереження та активні фотопастки</h2>
        <div className="grid-3">
          {initialLocations.map((loc) => (
            <article key={loc.id} className="card">
              <div>
                <span className="badge-status" style={{ fontSize: '0.8rem', color: 'var(--accent-green)' }}>
                  {loc.region}
                </span>
                <h3 style={{ marginTop: '6px' }}>{loc.title}</h3>
                <p>{loc.description}</p>
                <p style={{ marginTop: '10px', fontSize: '0.85rem' }}>
                  <strong>Види:</strong> {loc.species}
                </p>
              </div>
              <div style={{ marginTop: '16px' }}>
                <Link to="/catalog" className="btn btn-primary">Детальніше</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Метеовіджет (Лаб №4) */}
      <WeatherWidget />

      {/* Інтерактивна карта посилань SVG (Лаб №2 — графічний елемент з картою посилань) */}
      <section className="card" style={{ marginTop: '24px' }}>
        <h2>Інтерактивна схема зон моніторингу (Image Map)</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '12px' }}>
          Натисніть на сектор заповідника на схемі нижче для переходу до камер спостереження:
        </p>
        <svg viewBox="0 0 600 180" style={{ width: '100%', maxWidth: '600px', border: '1px solid var(--border-color)', borderRadius: '8px', background: '#e9f5ee' }}>
          <a href="/catalog">
            <rect x="20" y="30" width="160" height="120" rx="10" fill="#2d6a4f" />
            <text x="100" y="95" fill="#fff" textAnchor="middle" fontWeight="bold">Карпати (#104)</text>
          </a>
          <a href="/catalog">
            <rect x="220" y="30" width="160" height="120" rx="10" fill="#40916c" />
            <text x="300" y="95" fill="#fff" textAnchor="middle" fontWeight="bold">Полісся (#212)</text>
          </a>
          <a href="/catalog">
            <rect x="420" y="30" width="160" height="120" rx="10" fill="#52b788" />
            <text x="500" y="95" fill="#fff" textAnchor="middle" fontWeight="bold">Дельта Дністра (#309)</text>
          </a>
        </svg>
      </section>
    </main>
  );
}
