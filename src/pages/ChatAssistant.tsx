import { useState } from "react";

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">

      {open && (
        <div className="w-80 h-96 bg-black border border-cyan-400 p-4 rounded-xl shadow-xl">
          <p className="text-cyan-400 mb-2">AI Assistant</p>
          <p className="text-sm text-gray-300">
            Hello! Ask about Hevan's projects or skills.
          </p>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="mt-4 px-4 py-2 bg-cyan-500 rounded-full text-black font-semibold"
      >
        AI
      </button>

    </div>
  );
}
