'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { bootstrapDemo } from '../lib/api';

export default function HomePage() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startNewDemo = async () => {
    setBusy(true);
    setError(null);

    try {
      const uiBaseUrl = window.location.origin;

      const result = await bootstrapDemo({
        partner_id: 'hypernative',
        transaction_id: `txn_demo_${Date.now()}`,
        receiver: {
          receiver_id: `rcv_demo_${Date.now()}`,
          full_name: 'Demo Auto User',
        },
        ui_base_url: uiBaseUrl,
      });

      router.push(`/invite/${result.token}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start demo');
    } finally {
      setBusy(false);
    }
  };

  return (
    <main style={{ padding: 32, fontFamily: 'sans-serif' }}>
      <h1>Receiver Verification UI</h1>
      <p>Start a new verification session automatically.</p>

      <button onClick={startNewDemo} disabled={busy}>
        {busy ? 'Preparing demo…' : 'Start New Demo'}
      </button>

      {error ? (
        <p style={{ color: 'red', marginTop: 16 }}>{error}</p>
      ) : null}
    </main>
  );
}