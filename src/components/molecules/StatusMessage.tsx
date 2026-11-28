export function StatusMessage({ title, subtitle }: { title: string; subtitle: string }) {
  return <div className="message"><strong>{title}</strong><span>{subtitle}</span></div>
}
