import React, { useState } from 'react';

export default function DonatePage() {
  const [selectedFund, setSelectedFund] = useState('Закупівля нової фотопастки для Карпат');
  const [amount, setAmount] = useState(250);
  const [cart, setCart] = useState([]);
  const [paid, setPaid] = useState(false);

  const addToCart = () => {
    setCart([...cart, { id: Date.now(), fund: selectedFund, amount: Number(amount) }]);
    setPaid(false);
  };

  const total = cart.reduce((acc, item) => acc + item.amount, 0);

  return (
    <main className="container">
      <h1>Кошик підтримки та благодійні внески</h1>
      <p style={{ color: 'var(--text-muted)' }}>
        Оберіть екологічну програму та сформуйте кошик допомоги для порятунку диких тварин.
      </p>

      <div className="form-card" style={{ maxWidth: '100%' }}>
        <div className="form-group">
          <label htmlFor="fund-select">Напрямок підтримки:</label>
          <select id="fund-select" value={selectedFund} onChange={(e) => setSelectedFund(e.target.value)}>
            <option value="Закупівля нової фотопастки для Карпат">Закупівля нової фотопастки для Карпат</option>
            <option value="Корм та реабілітація диких тварин взимку">Корм та реабілітація диких тварин взимку</option>
            <option value="Очищення русел малих річок України">Очищення русел малих річок України</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="donate-amount">Сума внеску (грн):</label>
          <input
            id="donate-amount"
            type="number"
            min="10"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <button type="button" className="btn btn-primary" onClick={addToCart}>
          + Додати до кошика підтримки
        </button>

        {cart.length > 0 && (
          <div style={{ marginTop: '24px' }}>
            <h3>Ваш кошик внесків:</h3>
            <ul style={{ paddingLeft: '20px', margin: '10px 0' }}>
              {cart.map((item) => (
                <li key={item.id}>{item.fund} — <strong>{item.amount} грн</strong></li>
              ))}
            </ul>
            <p><strong>Загальна сума до сплати: {total} грн</strong></p>
            <button
              type="button"
              className="btn btn-primary"
              style={{ marginTop: '10px' }}
              onClick={() => {
                setCart([]);
                setPaid(true);
              }}
            >
              Оформити внесок
            </button>
          </div>
        )}

        {paid && (
          <p style={{ color: 'var(--accent-green)', fontWeight: 'bold', marginTop: '16px' }}>
            💚 Дякуємо! Ваш благодійний внесок успішно оформлено.
          </p>
        )}
      </div>
    </main>
  );
}
