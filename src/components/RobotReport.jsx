export default function RobotReport({ report }) {
  if (!report) {
    return (
      <p className="text-slate-500 text-sm italic">
        Sin datos todavía…
      </p>
    );
  }

  const [row, col, facing] = report.split(",");

  return (
    <div className="flex gap-4">

      {/* FILA */}
      <div className="flex-1 bg-slate-800 rounded-xl p-3 text-center shadow-sm">
        <p className="text-xs text-slate-400">Fila</p>
        <p className="text-lg font-semibold text-white">{row}</p>
      </div>

      {/* COLUMNA */}
      <div className="flex-1 bg-slate-800 rounded-xl p-3 text-center shadow-sm">
        <p className="text-xs text-slate-400">Columna</p>
        <p className="text-lg font-semibold text-white">{col}</p>
      </div>

      {/* DIRECCIÓN */}
      <div className="flex-1 bg-slate-800 rounded-xl p-3 text-center shadow-sm">
        <p className="text-xs text-slate-400">Dirección</p>
        <p className="text-lg font-semibold text-indigo-400">{facing}</p>
      </div>

    </div>
  );
}
