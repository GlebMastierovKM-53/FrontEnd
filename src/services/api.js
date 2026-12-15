import { initialLocations, initialReports, initialBlogPosts } from '../data/mockData.js';

const STORAGE_KEYS = {
  REPORTS: 'ecopulse_reports',
  USER: 'ecopulse_user',
  DONATIONS: 'ecopulse_donations'
};

// Реальний AJAX запит до відкритого API погоди (Лаб №4)
export async function fetchReserveWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Помилка сервера погоди: HTTP ${response.status}`);
  }
  return await response.json();
}

// REST API ендпоїнт 1: Отримання локацій
export async function apiGetLocations() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(initialLocations), 250);
  });
}

// REST API ендпоїнт 2: Отримання та пагінація звітів (GET)
export async function apiGetReports(page = 1, limit = 5) {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.REPORTS)) || initialReports;
  const start = (page - 1) * limit;
  return {
    data: saved.slice(start, start + limit),
    total: saved.length,
    page
  };
}

// REST API ендпоїнт 3: Створення нового звіту (POST)
export async function apiCreateReport(newReport) {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.REPORTS)) || initialReports;
  const created = {
    ...newReport,
    id: Date.now(),
    date: new Date().toISOString().slice(0, 10),
    status: 'На перевірці'
  };
  const updated = [created, ...saved];
  localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(updated));
  return created;
}

// REST API ендпоїнт 4: Модерація звіту адміністратором (PATCH / DELETE)
export async function apiUpdateReportStatus(id, status) {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.REPORTS)) || initialReports;
  const updated = saved.map((r) => (r.id === id ? { ...r, status } : r));
  localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(updated));
  return updated;
}

export async function apiDeleteReport(id) {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.REPORTS)) || initialReports;
  const updated = saved.filter((r) => r.id !== id);
  localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(updated));
  return updated;
}

export function apiGetBlogPosts() {
  return initialBlogPosts;
}
