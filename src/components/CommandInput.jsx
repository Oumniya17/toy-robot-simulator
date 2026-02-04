import { useState } from "react";

export default function CommandInput({ onCommand }) {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    if (!value.trim()) return;
    onCommand(value);
    setValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="flex gap-4 items-center">

      {/* INPUT */}
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="PLACE_ROBOT 1,1,NORTH"
        className="
          flex-1
          px-5 py-3
          rounded-xl
          bg-slate-800
          text-white
          placeholder:text-slate-400
          border border-slate-700
          outline-none

          focus:ring-2 focus:ring-indigo-500
          focus:border-indigo-500
          transition
        "
      />

      {/* BOTÓN */}
      <button
        onClick={handleSubmit}
        className="
          px-6 py-3
          rounded-xl
          bg-indigo-500 hover:bg-indigo-600
          font-semibold

          transition-all duration-200
          hover:scale-105
          shadow-md
        "
      >
        Ejecutar
      </button>

    </div>
  );
}

