'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getInvitationByToken } from '../../../lib/api';

export default function InvitePage({
  params,
}: {
  params: { token: string };
}) {
  const [assessmentId, setAssessmentId] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const invitation = await getInvitationByToken(params.token);
      setAssessmentId(invitation.assessment_id);
    }

    load();
  }, [params.token]);

  if (!assessmentId) {
    return (
      <main style={{ padding: 32 }}>
        <h1>Loading...</h1>
      </main>
    );
  }

  return (
    <main style={{ padding: 32 }}>
      <h1>Receiver Verification</h1>

      <Link href={`/invite/${params.token}/consent?assessment_id=${assessmentId}`}>
        Start verification
      </Link>
    </main>
  );
}