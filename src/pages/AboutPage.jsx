import React from 'react';

export default function AboutPage() {
  return (
    <main className="container">
      <h1>Про проєкт EcoPulse та FAQ</h1>

      <section className="card" style={{ marginTop: '20px' }}>
        <h2>Наша місія</h2>
        <p style={{ marginTop: '8px' }}>
          <strong>EcoPulse</strong> об'єднує екологів, науковців та небайдужих громадян для захисту дикої природи України.
          Ми встановлюємо автономні фотопастки у заповідниках та даємо кожному інструмент для швидкої фіксації еко-порушень.
        </p>

        <h3 style={{ marginTop: '20px' }}>Етапи реагування на звернення волонтера (Нумерований список):</h3>
        <ol style={{ paddingLeft: '24px', marginTop: '8px' }}>
          <li>Користувач завантажує фото або відео з геолокацією на платформу.</li>
          <li>Модератор перевіряє достовірність даних у панелі адміністратора.</li>
          <li>Формується волонтерська група або передається запит до екологічної інспекції.</li>
          <li>Після вирішення проблеми волонтеру нараховуються бали активіста.</li>
        </ol>

        <h3 style={{ marginTop: '20px' }}>Часті запитання (FAQ):</h3>
        <ul style={{ paddingLeft: '24px', marginTop: '8px' }}>
          <li><strong>Чи безпечно це для тварин?</strong> Так, усі камери працюють в інфрачервоному спектрі без спалаху.</li>
          <li><strong>Як стати адміністратором?</strong> Увійдіть у кабінет з тестовим логіном <code>admin@ecopulse.ua</code> (пароль <code>admin123</code>).</li>
        </ul>
      </section>
    </main>
  );
}
