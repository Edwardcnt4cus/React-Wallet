export default function HistoryCard({ title, value }) {
  return (
    <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="text-lg font-semibold text-slate-900 mt-1">{value}</p>
    </div>
  );
}
