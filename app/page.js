export default function Page() {
  return (
    <main style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica, Arial, sans-serif', lineHeight: 1.5, padding: '2rem', maxWidth: 760, margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Agentic Starter</h1>
      <p style={{ color: '#555', marginBottom: '1.25rem' }}>Next.js app deployed to Vercel.</p>

      <section style={{ display: 'grid', gap: '1rem' }}>
        <a href="/api/health" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: '#111', border: '1px solid #e5e7eb', borderRadius: 12, padding: '0.75rem 1rem' }}>
          <span>Health check</span>
          <code style={{ background: '#f3f4f6', padding: '0.25rem 0.5rem', borderRadius: 6, color: '#374151' }}>/api/health</code>
        </a>

        <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: '1rem' }}>
          <h2 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>It works</h2>
          <p style={{ color: '#444' }}>If you can see this page, the app is running.</p>
        </div>
      </section>
    </main>
  );
}
