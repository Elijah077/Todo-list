import React, { useState } from "react";
import "./Counter.css";

const Counter = () => {
  const [number, setNumber] = useState(0);

  return (
    <>
      <section className="counter-app flex flex-col">
        <p className="view-conter text-center bg-black w-2xs rounded ">{number}</p>
        <div className="conter-btn">
          <button
            type="button"
            className="btn cursor-pointer hover:text-purple-800 bg-green-600 rounded"
            onClick={() => setNumber((prev) => prev + 1)}>
            Increase
          </button>
          <button type="button" className="btn cursor-pointer hover:text-black bg-blue-500 rounded" onClick={() => setNumber(0)}>
            Reset
          </button>
          <button
            type="button"
            className="btn cursor-pointer hover:text-orange-400 bg-red-600 rounded"
            onClick={() => setNumber((prev) => (prev > 0 ? prev - 1 : prev))}>
            Decrease
          </button>
        </div>
      </section>
    </>
  );
};

export default Counter;
