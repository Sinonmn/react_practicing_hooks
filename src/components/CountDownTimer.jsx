import { useState, useEffect, useCallback } from "react";
import MyButton from "./Mybutton";

const CountDownTimes = () => {
  const [seconds, setSeconds] = useState(10);
  const [key, setKey] = useState(0);
  const handleReset = useCallback(() => {
    setKey((prev) => prev + 1);
    setSeconds(10);
  }, []);

  useEffect(() => {
    const timer = setInterval(
      () => setSeconds((prev) => (prev > 0 ? prev - 1 : 0)),
      1000,
    );

    return () => {
      clearInterval(timer);
    };
  }, [key]);

  return (
    <div className="mb-5 flex flex-col items-center justify-center space-y-4 p-2">
      <div className="relative">
        <h1
          className={`text-6xl font-black tabular-nums tracking-tight transition-colors duration-300 ${
            seconds > 3 ? "text-rose-600" : "text-red-700 animate-pulse"
          }`}
        >
          {seconds}
          <span className="text-xl ml-1 text-rose-300 font-bold px-1">s</span>
        </h1>
      </div>

      <div className="h-6">
        {seconds === 0 && (
          <p className="text-sm font-black text-red-500 uppercase tracking-widest animate-bounce">
            Time is left!
          </p>
        )}
      </div>

      <div className="w-full [&>button]:w-full [&>button]:cursor-pointer [&>button]:flex [&>button]:items-center [&>button]:justify-center [&>button]:gap-2 [&>button]:py-2 [&>button]:px-4 [&>button]:bg-white [&>button]:border-2 [&>button]:border-rose-200 [&>button]:text-rose-600 [&>button]:rounded-xl [&>button]:font-bold [&>button]:text-xs [&>button]:uppercase [&>button]:tracking-tighter [&>button]:shadow-sm [&>button]:hover:bg-rose-600 [&>button]:hover:text-white [&>button]:hover:border-rose-600 [&>button]:active:scale-95 [&>button]:transition-all">
        <MyButton onClick={handleReset}>Reset Timer</MyButton>
      </div>
    </div>
  );
};

export default CountDownTimes;
