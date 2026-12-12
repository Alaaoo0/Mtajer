import { db } from '@/lib/db';

export default async function TestDbPage() {
  let status = 'loading';
  let errorMsg = '';
  let count = 0;

  try {
    // محاولة جلب عدد المستخدمين
    count = await db.user.count();
    status = 'success';
  } catch (e: any) {
    status = 'error';
    errorMsg = e.message || JSON.stringify(e, null, 2);
  }

  return (
    <div style={{ padding: 50, fontFamily: 'monospace', direction: 'ltr', backgroundColor: '#111', color: '#fff', minHeight: '100vh' }}>
      <h1 style={{ color: 'cyan' }}>DB Connection Test</h1>
      <hr />
      <p>Status: <strong style={{ color: status === 'success' ? 'lightgreen' : 'red' }}>{status}</strong></p>
      
      {status === 'success' && (
        <p>Total Users in DB: <strong style={{ fontSize: '24px', color: 'yellow' }}>{count}</strong></p>
      )}

      {status === 'error' && (
        <div>
          <h2 style={{ color: 'red' }}>Error Details:</h2>
          <pre style={{ color: 'red', whiteSpace: 'pre-wrap', backgroundColor: '#300', padding: 20, borderRadius: 10 }}>
            {errorMsg}
          </pre>
        </div>
      )}
    </div>
  );
}
