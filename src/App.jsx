import { useState, useEffect } from "react";

export default function AutoCounter() {
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(true);

  // Auto increment when running
  useEffect(() => {
    if (!running) return; // stop if paused

    const interval = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval); // cleanup
  }, [running]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-4">Auto Counter</h1>
      <p className="text-xl mb-6">Count: {count}</p>

      <div className="flex gap-4">
        <button
          onClick={() => setRunning(true)}
          className="px-4 py-2 bg-green-500 text-white rounded-2xl shadow-md hover:bg-green-600"
        >
          Start
        </button>
        <button
          onClick={() => setRunning(false)}
          className="px-4 py-2 bg-red-500 text-white rounded-2xl shadow-md hover:bg-red-600"
        >
          Pause
        </button>
        <button
          onClick={() => setCount(0)}
          className="px-4 py-2 bg-blue-500 text-white rounded-2xl shadow-md hover:bg-blue-600"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
