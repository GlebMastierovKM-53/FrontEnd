import React from 'react';
import { apiGetBlogPosts } from '../services/api.js';

export default function BlogPage() {
  const posts = apiGetBlogPosts();

  return (
    <main className="container">
      <h1>Екологічний блог та успішні кейси порятунку</h1>
      <p style={{ color: 'var(--text-muted)' }}>
        Корисні статті, аналітика заповідників та звіти про проведені акції волонтерів EcoPulse.
      </p>

      <div className="grid-3">
        {posts.map((post) => (
          <article key={post.id} className="card">
            <div>
              <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--accent-green)' }}>
                {post.category} • {post.date}
              </span>
              <h3 style={{ marginTop: '8px' }}>{post.title}</h3>
              <p>{post.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
