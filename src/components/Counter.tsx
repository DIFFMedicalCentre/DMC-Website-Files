import React, { useEffect, useState } from "react";
import CountUp from "react-countup";

interface CounterProps {
  end: number;
  duration?: number;
  title: string;
}

const Counter: React.FC<CounterProps> = ({ end, duration = 2, title }) => {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    setAnimate(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  return (
    <div className="flex flex-col items-center justify-center">
      {animate ? <CountUp end={end} duration={duration} className="text-4xl font-bold" />
        : <span className="text-4xl font-bold">{end}</span>}
      <p className="text-lg mt-2">{title}</p>
    </div>
  );
};

export default Counter;
