export default function StatsCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: string | number;
  icon?: string;
  color?: string;
}) {
  return (
    <div className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-medium text-slate-600">{title}</h2>
          <div className="mt-1 text-2xl font-semibold text-slate-900">
            {value}
          </div>
        </div>
        <div
          className={`h-11 w-11 rounded-lg text-white flex items-center justify-center bg-linear-to-br ${color}`}
          aria-hidden
        >
          <span className="text-lg">{icon}</span>
        </div>
      </div>
    </div>
  );
}
