'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function ConsentPage({
  params,
}: {
  params: { token: string };
}) {
  const searchParams = useSearchParams();
  const assessmentId = searchParams.get('assessment_id');

  return (
    <main style={{ padding: 32, fontFamily: 'sans-serif' }}>
      <h1>Consent</h1>
      <p>
        By continuing, you consent to the recording and processing needed for this verification flow.
      </p>

      <label style={{ display: 'block', margin: '16px 0' }}>
        <input type="checkbox" defaultChecked /> I understand and agree.
      </label>

      {assessmentId ? (
        <Link href={`/invite/${params.token}/capture?assessment_id=${assessmentId}`}>
          Proceed to camera check
        </Link>
      ) : (
        <p style={{ color: 'red' }}>Missing assessment id</p>
      )}
    </main>
  );
}