export function StatusBadge({ status }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] font-[700]"
      style={{ color: status.color, borderColor: status.border, backgroundColor: status.bg }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: status.color }} />
      {status.label}
    </span>
  );
}
