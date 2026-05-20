const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

async function fetchJson(path: string, init?: RequestInit) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

export async function getInvitationByToken(token: string) {
  return fetchJson(`/v1/invitations/by-token/${token}`);
}

export async function createSession(assessmentId: string) {
  return fetchJson(`/v1/assessments/${assessmentId}/session`, {
    method: 'POST',
    body: JSON.stringify({}),
  });
}

export async function startSession(sessionId: string, payload: unknown) {
  return fetchJson(`/v1/sessions/${sessionId}/start`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function completeUpload(sessionId: string, payload: unknown) {
  return fetchJson(`/v1/sessions/${sessionId}/upload-complete`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function getResult(assessmentId: string) {
  return fetchJson(`/v1/assessments/${assessmentId}/result`);
}

export async function bootstrapDemo(payload?: {
  partner_id?: string;
  transaction_id?: string;
  receiver?: {
    receiver_id?: string;
    full_name?: string;
  };
  ui_base_url?: string;
}) {
  return fetchJson('/v1/demo/bootstrap', {
    method: 'POST',
    body: JSON.stringify(payload || {}),
  });
}