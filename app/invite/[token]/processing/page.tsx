'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getResult } from '../../../../lib/api';

export default function ProcessingPage({
  params,
}: {
  params: { token: string };
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const assessmentId = searchParams.get('assessment_id');
  const [message, setMessage] = useState('Processing verification...');

  useEffect(() => {
    if (!assessmentId) return;

    let cancelled = false;

    async function poll() {
      try {
        const result = await getResult(assessmentId as string);

        if (cancelled) return;

        if (result.status === 'completed') {
          const qs = new URLSearchParams({
            assessment_id: result.assessment_id,
            score: String(result.score ?? ''),
            decision: String(result.decision ?? ''),
            risk_band: String(result.risk_band ?? ''),
            confidence: String(result.confidence ?? ''),
          });

          router.push(`/invite/${params.token}/completed?${qs.toString()}`);
          return;
        }

        setMessage('Still processing...');
      } catch {
        setMessage('Waiting for result...');
      }

      if (!cancelled) {
        setTimeout(poll, 1500);
      }
    }

    poll();

    return () => {
      cancelled = true;
    };
  }, [assessmentId, params.token, router]);

  return (
    <main style={{ padding: 32, fontFamily: 'sans-serif' }}>
      <h1>Processing</h1>
      <p>{message}</p>
    </main>
  );
}