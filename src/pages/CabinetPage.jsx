import React, { useState } from 'react';

export default function CabinetPage({ user, onLogin, onLogout }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 5) {
      setError('Введіть коректний email та пароль (мінімум 5 символів).');
      return;
    }

    const role = email.toLowerCase() === 'admin@ecopulse.ua' ? 'admin' : 'volunteer';
    const userData = {
      name: isRegister && name ? name : email.split('@')[0],
      email,
      role,
      points: 140
    };
    onLogin(userData);
    setError('');
  };

  if (user) {
    return (
      <main className="container">
        <div className="card">
          <h1>Особистий кабінет: {user.name}</h1>
          <p style={{ marginTop: '8px' }}><strong>Email:</strong> {user.email}</p>
          <p><strong>Роль у системі:</strong> {user.role === 'admin' ? 'Адміністратор платформи' : 'Активний волонтер'}</p>
          <p><strong>Накопичені бали активіста:</strong> {user.points} EcoPoints</p>

          <div style={{ marginTop: '20px' }}>
            <button type="button" className="btn btn-danger" onClick={onLogout}>
              Вийти з акаунта
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="container">
      <div className="form-card">
        <h1>{isRegister ? 'Реєстрація волонтера' : 'Вхід до особистого кабінету'}</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>
          Підказка для тестування адмін-прав: увійдіть з поштою <strong>admin@ecopulse.ua</strong> (пароль <strong>admin123</strong>)
        </p>

        <form onSubmit={handleSubmit} noValidate>
          {isRegister && (
            <div className="form-group">
              <label htmlFor="auth-name">Ім'я та прізвище:</label>
              <input id="auth-name" type="text" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="auth-email">Електронна пошта:</label>
            <input id="auth-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="form-group">
            <label htmlFor="auth-pass">Пароль:</label>
            <input id="auth-pass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          {error && <div className="error-msg" style={{ marginBottom: '12px' }}>{error}</div>}

          <button type="submit" className="btn btn-primary">
            {isRegister ? 'Зареєструватися' : 'Увійти'}
          </button>

          <button
            type="button"
            className="btn btn-light"
            style={{ marginLeft: '10px' }}
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? 'Вже є акаунт? Увійти' : 'Створити новий акаунт'}
          </button>
        </form>
      </div>
    </main>
  );
}
