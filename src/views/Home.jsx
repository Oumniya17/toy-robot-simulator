import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="
      relative min-h-screen
      flex flex-col items-center justify-center text-center
      text-white px-6 overflow-hidden
      bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900
    ">

      {/* Glow decorativo fondo */}
      <div className="absolute w-[700px] h-[700px] bg-indigo-600/20 blur-3xl rounded-full -top-40"></div>

      {/* Título */}
      <h1 className="
        text-6xl md:text-7xl font-extrabold mb-8
        bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-300
        bg-clip-text text-transparent drop-shadow-2xl
      ">
        🤖 Toy Robot Simulator
      </h1>

      {/* TEXTO NUEVO PRO */}
      <p className="
        text-slate-300 text-xl max-w-2xl mb-14 leading-relaxed
      ">
        <span className="text-white font-semibold">Planifica.</span>{" "}
        <span className="text-white font-semibold">Ejecuta.</span>{" "}
        <span className="text-white font-semibold">Optimiza.</span><br />
        Controla cada movimiento del robot en un entorno táctico con estética
        profesional y experiencia fluida.
      </p>

      {/* BOTÓN ULTRA PRO */}
      <Link
        to="/game"
        className="
          group relative
          px-12 py-5 text-xl font-semibold
          rounded-2xl
          bg-gradient-to-r from-indigo-500 to-cyan-500
          shadow-2xl shadow-indigo-500/30
          transition-all duration-300
          hover:scale-110 hover:shadow-cyan-400/40
          active:scale-95
        "
      >
        <span className="relative z-10">Iniciar simulación →</span>

        {/* glow animado */}
        <span className="
          absolute inset-0 rounded-2xl
          bg-gradient-to-r from-indigo-500 to-cyan-500
          blur-xl opacity-40
          group-hover:opacity-70 transition
        "></span>
      </Link>

            {/* micro detalle abajo */}
      <p className="absolute bottom-6 text-slate-600 text-sm">
        Built with React • Tailwind • Sweet UX
      </p>

    </div>
  );
}
