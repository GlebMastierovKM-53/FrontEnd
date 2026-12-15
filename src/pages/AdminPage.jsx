import React, { useState, useEffect } from 'react';
import { apiGetReports, apiUpdateReportStatus, apiDeleteReport } from '../services/api.js';

export default function AdminPage({ user }) {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    apiGetReports(1, 50).then((res) => setReports(res.data));
  }, []);

  if (!user || user.role !== 'admin') {
    return (
      <main className="container">
        <div className="card">
          <h2>Доступ обмежено</h2>
          <p>Ця сторінка доступна лише адміністраторам. Увійдіть через <strong>admin@ecopulse.ua</strong> у кабінеті.</p>
        </div>
      </main>
    );
  }

  const handleApprove = async (id) => {
    const updated = await apiUpdateReportStatus(id, 'Схвалено');
    setReports(updated);
  };

  const handleDelete = async (id) => {
    const updated = await apiDeleteReport(id);
    setReports(updated);
  };

  return (
    <main className="container">
      <h1>🛡️ Панель адміністратора EcoPulse</h1>
      <p style={{ color: 'var(--text-muted)' }}>
        Модерація звітів користувачів, підтвердження екологічних звернень та управління контентом.
      </p>

      <table className="data-table">
        <thead>
          <tr>
            <th>Дата</th>
            <th>Автор</th>
            <th>Локація</th>
            <th>Тип</th>
            <th>Статус</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((r) => (
            <tr key={r.id}>
              <td>{r.date}</td>
              <td>{r.author}</td>
              <td>{r.location}</td>
              <td>{r.type}</td>
              <td><strong>{r.status}</strong></td>
              <td>
                <button type="button" className="btn btn-primary" style={{ padding: '5px 10px', marginRight: '8px', fontSize: '0.85rem' }} onClick={() => handleApprove(r.id)}>
                  Схвалити
                </button>
                <button type="button" className="btn btn-danger" onClick={() => handleDelete(r.id)}>
                  Видалити
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
