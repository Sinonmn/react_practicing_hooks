import { useEffect, useRef, useState } from "react";

const ClickContainer = () => {
  const areaRef = useRef(null);

  const [isInside, setIsInside] = useState(null);

  useEffect(() => {
    const handleClick = (event) => {
      if (areaRef.current && !areaRef.current.contains(event.target)) {
        setIsInside(false);
      } else {
        setIsInside(true);
      }
    };
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto space-y-6">
      <div
        ref={areaRef}
        className="w-full h-64 bg-gradient-to-br from-red-500 to-rose-600 rounded-3xl shadow-lg shadow-red-100 cursor-pointer transition-transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center border-4 border-white"
      >
        <span className="text-white/30 font-black uppercase tracking-widest pointer-events-none">
          Target Area
        </span>
      </div>

      <div className="w-full min-h-[60px] flex items-center justify-center transition-all">
        {isInside === null && (
          <p className="text-gray-400 font-bold animate-pulse uppercase tracking-tight">
            Touch the screen!
          </p>
        )}

        {isInside === true && (
          <div className="bg-green-50 border border-green-100 px-6 py-2 rounded-full shadow-sm animate-in fade-in zoom-in duration-200">
            <p className="text-green-600 font-black uppercase text-sm tracking-tighter">
              Last click was INSIDE
            </p>
          </div>
        )}

        {isInside === false && (
          <div className="bg-orange-50 border border-orange-100 px-6 py-2 rounded-full shadow-sm animate-in fade-in zoom-in duration-200">
            <p className="text-orange-600 font-black uppercase text-sm tracking-tighter">
              Last click was OUTSIDE
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClickContainer;
