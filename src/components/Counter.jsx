import React, { useEffect,useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("component mounted")
  },[])
  useEffect(() => {
    alert("count has changed")
  },[count])
 
  function Increment() { 
    if (count < 20) { 
      setCount(count +1); }
    } 
  function Decrement() { 
    if (count > 0) { 
      setCount(count - 1); }
    } 
  function Multi(){
    if (count*3 <=20){
      setCount(count*3);
    }
  }
  function Reset() { 
    setCount(0); 
  }

  return (
    // Deep Matte Charcoal/Black Canvas Background
    <div className="min-h-screen bg-[#121212] flex flex-col items-center justify-center px-6">

      {/* Main Counter Card Container */}
      <div className="bg-[#1a1a1a] border border-[#2a2a2a] p-10 md:p-12 rounded-3xl shadow-2xl flex flex-col items-center max-w-sm w-full">
        
        {/* Subdued Section Label */}
        <span className="text-xs font-semibold tracking-widest text-[#a0a0a0] uppercase mb-4 block">
          Interactive Demo
        </span>

        {/* Big Crisp Counter Typography */}
        <h1 className="text-7xl font-extrabold text-[#f5f5f5] tracking-tight mb-8 tabular-nums">
          {count}
        </h1>

        {/* Action Controls Group */}
        <div className="flex flex-wrap gap-3 justify-center w-full">

          {/* Increment Button - High Contrast Accent */}
          <button
            onClick={Increment}
            className="flex-1 min-w-[90px] px-4 py-3 bg-[#f5f5f5] hover:bg-[#e0e0e0] text-[#121212] 
            rounded-xl font-semibold text-sm transition duration-200 shadow-md active:scale-95"
          >
            Increment
          </button>

          {/* Decrement Button - Dark Matte Bordered */}
          <button
            onClick={Decrement}
            className="flex-1 min-w-[90px] px-4 py-3 border border-[#404040] text-[#b3b3b3] 
            hover:bg-[#262626] hover:text-[#f5f5f5] rounded-xl font-medium text-sm transition duration-200 active:scale-95"
          >
            Decrement
          </button>
          <button
            onClick={Multi}
            className="flex-1 min-w-[90px] px-4 py-3 border border-[#404040] text-[#b3b3b3] 
            hover:bg-[#262626] hover:text-[#f5f5f5] rounded-xl font-medium text-sm transition duration-200 active:scale-95"
          >
           Multiply
          </button>


          {/* Reset Button - Dark Matte Bordered */}
          <button
            onClick={Reset}
            className="w-full sm:w-auto px-5 py-3 border border-[#404040] text-[#8e8e8e] 
            hover:bg-[#262626] hover:text-[#f5f5f5] rounded-xl font-medium text-sm transition duration-200 active:scale-95"
          >
            Reset
          </button>

        </div>

        {/* Optional Logic Constraint Hint */}
        <p className="text-xs text-[#666666] mt-6 tracking-wide">
          Range limit configured between 0 and 20
        </p>

      </div>

    </div>
  );
}

export default Counter;