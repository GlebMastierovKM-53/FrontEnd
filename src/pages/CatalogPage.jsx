import React, { useState, useEffect } from 'react';
import { apiGetLocations, apiGetReports, apiCreateReport } from '../services/api.js';

export default function CatalogPage({ user }) {
  const [locations, setLocations] = useState([]);
  const [reports, setReports] = useState([]);
  const [filterRegion, setFilterRegion] = useState('Усі');

  // Поля форми додавання звіту / коментаря (Лаб №3 — валідація без перезавантаження)
  const [locationInput, setLocationInput] = useState('');
  const [reportType, setReportType] = useState('Несанкціоноване сміттєзвалище');
  const [commentInput, setCommentInput] = useState('');
  const [fileName, setFileName] = useState('');
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    apiGetLocations().then(setLocations);
    apiGetReports().then((res) => setReports(res.data));
  }, []);

  // Перевірка при втраті фокусу (onBlur — вимога Лаб №3)
  const validateLocationBlur = () => {
    if (locationInput.trim().length < 4) {
      setErrors((prev) => ({ ...prev, location: 'Вкажіть точну локацію (мінімум 4 символи).' }));
    } else {
      setErrors((prev) => ({ ...prev, location: '' }));
    }
  };

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (locationInput.trim().length < 4) newErrors.location = 'Вкажіть точну локацію.';
    if (commentInput.trim().length < 10) newErrors.comment = 'Опис проблеми має містити щонайменше 10 символів.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const created = await apiCreateReport({
      author: user ? user.name : 'Анонімний спостерігач',
      location: locationInput,
      type: reportType,
      comment: fileName ? `${commentInput} [Файл: ${fileName}]` : commentInput
    });

    setReports([created, ...reports]);
    setLocationInput('');
    setCommentInput('');
    setFileName('');
    setErrors({});
    setSuccessMsg('✅ Ваш еко-звіт успішно додано до стрічки спостережень!');
  };

  const filteredLocations = filterRegion === 'Усі'
    ? locations
    : locations.filter((l) => l.region === filterRegion);

  return (
    <main className="container">
      <h1>Каталог локацій, фотопастки та звіти волонтерів</h1>

      {/* Фільтр регіонів */}
      <div style={{ margin: '16px 0', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {['Усі', 'Карпати', 'Полісся', 'Одещина'].map((reg) => (
          <button
            key={reg}
            type="button"
            className={`btn ${filterRegion === reg ? 'btn-primary' : 'btn-light'}`}
            onClick={() => setFilterRegion(reg)}
          >
            {reg}
          </button>
        ))}
      </div>

      {/* Таблиця камер (Лаб №2 — тег <table>) */}
      <table className="data-table">
        <thead>
          <tr>
            <th>ID Камери</th>
            <th>Назва та локація</th>
            <th>Регіон</th>
            <th>Зафіксовані види</th>
            <th>Статус</th>
          </tr>
        </thead>
        <tbody>
          {filteredLocations.map((loc) => (
            <tr key={loc.id}>
              <td>#{loc.id}</td>
              <td>{loc.title}</td>
              <td>{loc.region}</td>
              <td>{loc.species}</td>
              <td><strong>{loc.status}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Форма подачі нового звіту (Лаб №2 та №3) */}
      <section className="form-card" style={{ maxWidth: '100%', marginTop: '32px' }}>
        <h2>📸 Надіслати екологічний звіт або завантажити фотодоказ</h2>
        <form onSubmit={handleReportSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="rep-loc">Локація / Координати:</label>
            <input
              id="rep-loc"
              type="text"
              placeholder="Наприклад: Київ, Оболонський острів"
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
              onBlur={validateLocationBlur}
            />
            {errors.location && <div className="error-msg">{errors.location}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="rep-type">Тип події:</label>
            <select id="rep-type" value={reportType} onChange={(e) => setReportType(e.target.value)}>
              <option value="Несанкціоноване сміттєзвалище">Несанкціоноване сміттєзвалище</option>
              <option value="Зустріч із рідкісною твариною">Зустріч із рідкісною твариною</option>
              <option value="Забруднення водойми">Забруднення водойми</option>
              <option value="Незаконна вирубка лісу">Незаконна вирубка лісу</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="rep-file">Прикріпити фото або відео з місця події:</label>
            <input
              id="rep-file"
              type="file"
              accept="image/*,video/*"
              onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
            />
          </div>

          <div className="form-group">
            <label htmlFor="rep-comment">Детальний опис спостереження:</label>
            <textarea
              id="rep-comment"
              rows="3"
              placeholder="Опишіть ситуацію..."
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
            />
            {errors.comment && <div className="error-msg">{errors.comment}</div>}
          </div>

          <button type="submit" className="btn btn-primary">Опублікувати звіт</button>
          {successMsg && <p style={{ color: 'var(--accent-green)', marginTop: '10px', fontWeight: 'bold' }}>{successMsg}</p>}
        </form>
      </section>

      {/* Стрічка коментарів / звітів */}
      <section style={{ marginTop: '32px' }}>
        <h2>Стрічка звітів громади ({reports.length})</h2>
        <div className="grid-3">
          {reports.map((rep) => (
            <article key={rep.id} className="card">
              <div>
                <small style={{ color: 'var(--text-muted)' }}>{rep.date} • {rep.author}</small>
                <h3 style={{ marginTop: '4px' }}>{rep.type}</h3>
                <p><strong>Локація:</strong> {rep.location}</p>
                <p style={{ marginTop: '8px' }}>{rep.comment}</p>
              </div>
              <div style={{ marginTop: '12px', fontSize: '0.85rem', fontWeight: 'bold' }}>
                Статус модерації: {rep.status}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
