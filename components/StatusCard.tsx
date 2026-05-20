export function StatusCard({ title, text }: { title: string; text: string }) {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 12, padding: 24, maxWidth: 720 }}>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}
