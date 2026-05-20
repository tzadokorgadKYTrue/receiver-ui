'use client';

import { useState } from 'react';

export function PermissionGuard({ onGranted }: { onGranted: () => void }) {
  const [error, setError] = useState<string | null>(null);

  const requestPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      stream.getTracks().forEach((track) => track.stop());
      onGranted();
    } catch (err) {
      setError('Camera access was denied or unavailable.');
    }
  };

  return (
    <div>
      <button onClick={requestPermission}>Allow Camera</button>
      {error ? <p>{error}</p> : null}
    </div>
  );
}
