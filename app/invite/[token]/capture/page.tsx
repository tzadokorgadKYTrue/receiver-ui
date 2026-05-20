'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CameraCapture } from '../../../../components/CameraCapture';
import { PermissionGuard } from '../../../../components/PermissionGuard';
import { QuestionnairePanel } from '../../../../components/QuestionnairePanel';
import { completeUpload, createSession, startSession } from '../../../../lib/api';

export default function CapturePage({ params }: { params: { token: string } }) {
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const assessmentId = searchParams.get('assessment_id');

  const beginSession = async () => {
    if (!assessmentId) return;

    setBusy(true);
    try {
      const session = await createSession(assessmentId);
      setSessionId(session.session_id);

      await startSession(session.session_id, {
        device: {
          platform: 'web',
          browser: navigator.userAgent,
        },
      });
    } finally {
      setBusy(false);
    }
  };

  const onRecorded = async (_blob: Blob, duration: number) => {
    if (!sessionId || !assessmentId) return;

    setBusy(true);
    try {
      await completeUpload(sessionId, { capture_duration_seconds: duration });
      router.push(`/invite/${params.token}/processing?assessment_id=${assessmentId}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main style={{ padding: 32, fontFamily: 'sans-serif' }}>
      <h1>Capture Verification</h1>

      {!assessmentId ? (
        <p style={{ color: 'red' }}>Missing assessment id</p>
      ) : !permissionGranted ? (
        <PermissionGuard onGranted={() => setPermissionGranted(true)} />
      ) : !sessionId ? (
        <button onClick={beginSession} disabled={busy}>
          {busy ? 'Preparing…' : 'Begin Session'}
        </button>
      ) : (
        <>
          <QuestionnairePanel />
          <CameraCapture onRecorded={onRecorded} />
        </>
      )}
    </main>
  );
}