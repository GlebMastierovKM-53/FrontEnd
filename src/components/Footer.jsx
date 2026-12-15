import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="main-footer" role="contentinfo">
      <p><strong>EcoPulse</strong> — Інтерактивна платформа екологічного моніторингу та порятунку дикої природи</p>
      <p style={{ marginTop: '8px', fontSize: '0.9rem' }}>
        <Link to="/about" style={{ color: '#fff', marginRight: '14px' }}>Про проєкт</Link>
        <Link to="/catalog" style={{ color: '#fff', marginRight: '14px' }}>Фотопастки</Link>
        <Link to="/donate" style={{ color: '#fff' }}>Зробити внесок</Link>
      </p>
      <p style={{ marginTop: '12px', fontSize: '0.8rem', opacity: 0.85 }}>
        © 2026 Мастєров Гліб Ярославович, група КМ-53 (ФПМ, КПІ ім. Ігоря Сікорського)
      </p>
    </footer>
  );
}
