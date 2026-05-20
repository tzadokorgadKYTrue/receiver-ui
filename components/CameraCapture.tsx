'use client';

import { useEffect, useRef, useState } from 'react';

export function CameraCapture({ onRecorded }: { onRecorded: (blob: Blob, duration: number) => void }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const [recording, setRecording] = useState(false);
  const [startedAt, setStartedAt] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    navigator.mediaDevices.getUserMedia({ video: true, audio: false }).then((stream) => {
      if (!active) return;
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    }).catch(() => {
      // handled in UI layer if needed
    });

    return () => {
      active = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const start = () => {
    if (!streamRef.current) return;
    chunksRef.current = [];
    const recorder = new MediaRecorder(streamRef.current, { mimeType: 'video/webm' });
    recorderRef.current = recorder;
    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) chunksRef.current.push(event.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'video/webm' });
      const duration = startedAt ? Math.max(1, Math.round((Date.now() - startedAt) / 1000)) : 0;
      onRecorded(blob, duration);
    };
    setStartedAt(Date.now());
    setRecording(true);
    recorder.start();
  };

  const stop = () => {
    recorderRef.current?.stop();
    setRecording(false);
  };

  return (
    <div>
      <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', maxWidth: 640, borderRadius: 12 }} />
      <div style={{ marginTop: 16 }}>
        {!recording ? <button onClick={start}>Start Recording</button> : <button onClick={stop}>Stop Recording</button>}
      </div>
    </div>
  );
}
