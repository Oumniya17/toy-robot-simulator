import { useState } from "react";
import Board from "../components/Board";
import CommandInput from "../components/CommandInput";
import RobotReport from "../components/RobotReport";
import Swal from "sweetalert2";


const DIRECTIONS = ["NORTH", "EAST", "SOUTH", "WEST"];

export default function Game() {
  const [robot, setRobot] = useState(null);
  const [walls, setWalls] = useState([]);
  const [report, setReport] = useState("");

  /* ================= LÓGICA ================= */

  const handleCommand = (command) => {
    const parts = command.trim().split(" ");
    const action = parts[0];
    const args = parts[1] ? parts[1].split(",") : [];

    switch (action) {
      /* PLACE ROBOT */
      case "PLACE_ROBOT": {
        const [row, col, facing] = args;
        const r = parseInt(row);
        const c = parseInt(col);

        if (r >= 1 && r <= 5 && c >= 1 && c <= 5 && DIRECTIONS.includes(facing)) {
          setRobot({ row: r, col: c, facing });
        }
        break;
      }

      /* PLACE WALL */
      case "PLACE_WALL": {
        const [wRow, wCol] = args.map(Number);

        if (
          wRow >= 1 &&
          wRow <= 5 &&
          wCol >= 1 &&
          wCol <= 5 &&
          !walls.some((w) => w.row === wRow && w.col === wCol)
        ) {
          setWalls([...walls, { row: wRow, col: wCol }]);
        }
        break;
      }

      /* MOVE */
      case "MOVE": {
        if (!robot) return;

        let { row, col, facing } = robot;
        let newRow = row;
        let newCol = col;

        if (facing === "NORTH") newRow++;
        if (facing === "SOUTH") newRow--;
        if (facing === "EAST") newCol++;
        if (facing === "WEST") newCol--;

        if (
          newRow >= 1 &&
          newRow <= 5 &&
          newCol >= 1 &&
          newCol <= 5 &&
          !walls.some((w) => w.row === newRow && w.col === newCol)
        ) {
          setRobot({ row: newRow, col: newCol, facing });
        }

        break;
      }

      /* ROTAR */
      case "LEFT":
        if (!robot) return;
        setRobot({
          ...robot,
          facing: DIRECTIONS[(DIRECTIONS.indexOf(robot.facing) + 3) % 4],
        });
        break;

      case "RIGHT":
        if (!robot) return;
        setRobot({
          ...robot,
          facing: DIRECTIONS[(DIRECTIONS.indexOf(robot.facing) + 1) % 4],
        });
        break;

      /* REPORT */
      case "REPORT":
        if (robot) {
          const result = `${robot.row},${robot.col},${robot.facing}`;
          setReport(result);

          Swal.fire({
            title: "📍 Posición actual",
            html: `
              <b>Fila:</b> ${robot.row}<br/>
              <b>Columna:</b> ${robot.col}<br/>
              <b>Dirección:</b> ${robot.facing}
            `,
            icon: "info",
            confirmButtonColor: "#6366f1",
            background: "#1e293b",
            color: "#fff",
          });
        }
        break;

      default:
        break;
    }
  };

const resetGame = () => {
  Swal.fire({
    title: "¿Reiniciar simulación?",
    text: "Se perderán todas las posiciones y paredes",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, reiniciar",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#ef4444",
    cancelButtonColor: "#64748b",
    background: "#1e293b",
    color: "#fff",
  }).then((result) => {
    if (result.isConfirmed) {
      setRobot(null);
      setWalls([]);
      setReport("");

      Swal.fire({
        title: "Simulación reiniciada",
        icon: "success",
        timer: 1200,
        showConfirmButton: false,
        background: "#1e293b",
        color: "#fff",
      });
    }
  });
};


  /* ================= UI ================= */

  return (
    <div className="
      relative min-h-screen text-white overflow-hidden
      px-8 py-14
      bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900
    ">

      {/* glow decorativo fondo */}
      <div className="absolute w-[900px] h-[900px] bg-indigo-600/10 blur-3xl rounded-full -top-40 left-1/3"></div>

      {/* HEADER */}
      <h1 className="
        text-5xl font-bold text-center mb-16
        bg-gradient-to-r from-indigo-400 to-cyan-400
        bg-clip-text text-transparent
      ">
        🤖 Robot Control Panel
      </h1>

      {/* GRID PRINCIPAL */}
      <div className="grid xl:grid-cols-[2fr_1fr] gap-14 max-w-7xl mx-auto">

        {/* ================= TABLERO ================= */}
        <div className="
          relative
          bg-white/5 backdrop-blur-2xl
          border border-white/10
          rounded-[32px]
          p-12
          shadow-[0_40px_120px_rgba(0,0,0,0.6)]
          transition hover:scale-[1.01]
        ">
          <Board robot={robot} walls={walls} />

          {/* marco sutil */}
          <div className="absolute inset-0 rounded-[32px] ring-1 ring-white/10 pointer-events-none"></div>
        </div>


        {/* ================= PANEL DERECHO ================= */}
        <div className="flex flex-col gap-8">

          {/* CARD COMANDOS */}
          <div className="
            bg-white/5 backdrop-blur-xl
            border border-white/10
            rounded-3xl
            p-6
            shadow-xl
            hover:bg-white/10
            transition
          ">
            <p className="text-xs text-slate-400 mb-3 uppercase tracking-wider">
              Comandos
            </p>

            <CommandInput onCommand={handleCommand} />
          </div>


          {/* CARD REPORTE */}
          <div className="
            bg-white/5 backdrop-blur-xl
            border border-white/10
            rounded-3xl
            p-6
            shadow-xl
            hover:bg-white/10
            transition
          ">
            <p className="text-xs text-slate-400 mb-3 uppercase tracking-wider">
              Reporte
            </p>

            <RobotReport report={report} />
          </div>


          {/* RESET PRO */}
          <button
            onClick={resetGame}
            className="
              rounded-3xl py-4 font-semibold
              bg-red-500/80 backdrop-blur
              hover:bg-red-600
              shadow-lg
              transition-all duration-300
              hover:scale-105
            "
          >
            Reset simulación
          </button>

        </div>
      </div>
    </div>
  );
}

