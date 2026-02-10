import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Task Tracker',
  description: 'A sample Next.js task tracking application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0, padding: 0 }}>
        <header style={{ background: '#1a1a2e', color: 'white', padding: '1rem 2rem' }}>
          <h1 style={{ margin: 0, fontSize: '1.25rem' }}>Task Tracker</h1>
        </header>
        <main style={{ maxWidth: '960px', margin: '2rem auto', padding: '0 1rem' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
