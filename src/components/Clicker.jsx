import { useState, useEffect, useCallback } from "react";
import CountDownTimes from "./CountDownTimer";
import MyButton from "./Mybutton";

const Clicker = () => {
  const [counter, setCounter] = useState(0);
  const [showTimeOut, setShowTimeOut] = useState(false);

  const increment = useCallback(() => {
    setCounter((prev) => prev + 1);
  }, []);

  const changeShowTimeOut = useCallback(() => {
    setShowTimeOut((prev) => !prev);
  }, []);
  useEffect(() => {
    document.title = counter;
  }, [counter]);

  return (
    <div className="mb-5 flex flex-col items-center justify-center p-8 bg-white rounded-3xl border border-gray-100 shadow-2xl shadow-indigo-100/50 space-y-8 max-w-sm mx-auto transition-all">
      {/* Главный счетчик */}
      <div className="flex flex-col items-center">
        <span className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] mb-2">
          Current Count
        </span>
        <h1 className="text-8xl font-black text-indigo-600 tracking-tighter drop-shadow-sm">
          {counter}
        </h1>
      </div>

      <div className="flex flex-col w-full gap-4">
        {/* Кнопка Инкремента (+1) */}
        <div className="[&>button]:w-full [&>button]:cursor-pointer [&>button]:py-4 [&>button]:bg-indigo-600 [&>button]:text-white [&>button]:rounded-2xl [&>button]:font-black [&>button]:text-xl [&>button]:shadow-[0_4px_0_0_#4338ca] [&>button]:active:shadow-none [&>button]:active:translate-y-[4px] [&>button]:hover:bg-indigo-500 [&>button]:transition-all [&>button]:uppercase [&>button]:tracking-wider">
          <MyButton onClick={increment}>+1 Increment</MyButton>
        </div>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-gray-100"></div>
          <span className="flex-shrink mx-4 text-[10px] font-bold text-gray-300 uppercase tracking-widest">
            Settings
          </span>
          <div className="flex-grow border-t border-gray-100"></div>
        </div>

        {/* Кнопка Таймера - Сделал выразительнее */}
        <div className="[&>button]:w-full [&>button]:cursor-pointer [&>button]:py-3 [&>button]:bg-gray-50 [&>button]:border-2 [&>button]:border-gray-200 [&>button]:text-gray-700 [&>button]:rounded-2xl [&>button]:font-bold [&>button]:text-sm [&>button]:shadow-sm [&>button]:hover:border-indigo-400 [&>button]:hover:text-indigo-600 [&>button]:active:scale-95 [&>button]:transition-all [&>button]:flex [&>button]:items-center [&>button]:justify-center [&>button]:gap-2">
          <MyButton onClick={changeShowTimeOut}>
            {showTimeOut ? " Stop & Hide Timer" : "Start Countdown"}
          </MyButton>
        </div>
      </div>

      {/* Контейнер для таймера */}
      {showTimeOut && (
        <div className="w-full animate-bounce-short">
          <div className="bg-rose-50 border-2 border-rose-100 p-5 rounded-3xl flex flex-col items-center shadow-inner">
            <span className="text-[10px] font-black text-rose-400 uppercase tracking-widest mb-2">
              Time Remaining
            </span>
            <div className="text-rose-600 font-mono font-black text-3xl tabular-nums">
              <CountDownTimes />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Clicker;
