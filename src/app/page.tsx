import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <h2>Welcome to Task Tracker</h2>
      <p>A simple task management app built with Next.js and TypeScript.</p>
      <nav style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
        <Link
          href="/dashboard"
          style={{
            padding: '0.75rem 1.5rem',
            background: '#16213e',
            color: 'white',
            borderRadius: '8px',
            textDecoration: 'none',
          }}
        >
          Go to Dashboard
        </Link>
      </nav>
    </div>
  );
}
