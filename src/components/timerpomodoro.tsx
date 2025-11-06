import { useState, useEffect } from "react";

const TimerPomodoro = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isRunning && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(interval!);
            setIsRunning(false);
            alert("⏰ Tempo scaduto!");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, seconds]);

  const minuti = Math.floor(seconds / 60);
  const secondi = seconds % 60;

  return (
    
    <div className="flex items-center justify-start h-screen">
        
      <div className="text-6xl font-mono p-4 bg-black text-white shadow rounded">
        
        {minuti.toString().padStart(2, "0")}:
        {secondi.toString().padStart(2, "0")}
      </div>

      <div className="flex flex-col items-center ml-6">
        <button
          className="btn btn-primary mt-4"
          onClick={() => setSeconds(0)}
        >
          Reset Timer
        </button>

        <button
          onClick={() => setIsRunning(false)}
          className="bg-red-500 text-white px-4 py-2 rounded mt-2"
        >
          Stop
        </button>

        <button
          className="bg-green-500 text-white px-4 py-2 rounded mt-2"
          onClick={() => setIsRunning(true)}
        >
          Start
        </button>

        <button
          className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
          onClick={() => {
            setSeconds(1500); // 25 minuti
            setIsRunning(true);
          }}
        >
          Start Pomodoro
        </button>

        <button
          className="bg-yellow-500 text-white px-4 py-2 rounded mt-2"
          onClick={() => {
            setSeconds(300); // 5 minuti
            setIsRunning(true);
          }}
        >
          Pausa
        </button>
      </div>
    </div>
  );
};

export default TimerPomodoro;
