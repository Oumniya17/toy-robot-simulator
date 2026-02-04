export default function Board({ robot, walls }) {
  const size = 5;

  return (
    <div className="flex justify-center">

      {/* CONTENEDOR TABLERO */}
      <div
        className="
          grid grid-cols-5 gap-3
          p-6
          rounded-3xl
          bg-slate-900/60
          backdrop-blur-xl
          shadow-inner
        "
      >
        {[...Array(size * size)].map((_, i) => {
          const row = size - Math.floor(i / size);
          const col = (i % size) + 1;

          const isRobot =
            robot && robot.row === row && robot.col === col;

          const isWall =
            walls.some((w) => w.row === row && w.col === col);

          return (
            <div
              key={`${row}-${col}`}
              className={`
                w-16 h-16
                rounded-xl
                flex items-center justify-center
                text-xl font-bold

                transition-all duration-200

                ${
                  isWall
                    ? "bg-red-500/70 shadow-md"
                    : "bg-slate-800 hover:bg-slate-700 hover:scale-105 hover:shadow-lg"
                }
              `}
            >
              {isRobot && (
                <span className="animate-bounce drop-shadow-[0_0_10px_cyan]">
                  🤖
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

