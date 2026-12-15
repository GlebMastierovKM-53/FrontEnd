import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Header({ user, nightMode, onToggleNight }) {
  return (
    <header id="main-header" role="banner">
      <div className="header-inner">
        <NavLink to="/" className="logo-link" aria-label="EcoPulse На головну">
          EcoPulse
        </NavLink>

        <nav aria-label="Головна навігація сайту">
          <ul className="nav-list">
            <li><NavLink to="/" data-nav="true">Головна</NavLink></li>
            <li><NavLink to="/catalog" data-nav="true">Каталог / Мапа</NavLink></li>
            <li><NavLink to="/blog" data-nav="true">Блог</NavLink></li>
            <li><NavLink to="/about" data-nav="true">Про нас & FAQ</NavLink></li>
            <li><NavLink to="/donate" data-nav="true">Підтримати (Кошик)</NavLink></li>
            <li>
              <NavLink to="/cabinet" data-nav="true">
                {user ? `Кабінет (${user.name})` : 'Особистий кабінет'}
              </NavLink>
            </li>
            {user?.role === 'admin' && (
              <li><NavLink to="/admin" data-nav="true">Адмін-панель</NavLink></li>
            )}
            <li>
              <button
                type="button"
                className="btn btn-light"
                style={{ padding: '5px 10px', fontSize: '0.85rem' }}
                onClick={onToggleNight}
                aria-label="Перемкнути тему оформлення"
              >
                {nightMode ? '☀️ День' : '🌙 Ніч'}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
