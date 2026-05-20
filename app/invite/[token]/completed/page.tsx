'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function CompletedPage() {
  const searchParams = useSearchParams();

  const assessmentId = searchParams.get('assessment_id');
  const score = searchParams.get('score');
  const decision = searchParams.get('decision');
  const riskBand = searchParams.get('risk_band');
  const confidence = searchParams.get('confidence');

  const decisionColor =
    decision === 'approved' ? '#15803d' :
    decision === 'review' ? '#b45309' :
    '#b91c1c';

  return (
    <main style={{ padding: 32, fontFamily: 'sans-serif' }}>
      <h1>Verification Submitted</h1>
      <p>Your verification was completed successfully.</p>

      <div style={{ marginTop: 24, lineHeight: 1.8 }}>
        <div><strong>Assessment ID:</strong> {assessmentId}</div>
        <div><strong>Decision:</strong> <span style={{ color: decisionColor }}>{decision}</span></div>
        <div><strong>Score:</strong> {score}</div>
        <div><strong>Risk Band:</strong> {riskBand}</div>
        <div><strong>Confidence:</strong> {confidence}</div>
      </div>

      <div style={{ marginTop: 24 }}>
        <Link href="/">Start New Verification</Link>
      </div>
    </main>
  );
}