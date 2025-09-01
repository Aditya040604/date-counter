import { useState } from "react";

function App() {
  const [step, setStep] = useState(1);
  return (
    <div>
      <Slider step={step} setStep={setStep} />
      <Counter step={step} setStep={setStep} />
    </div>
  );
}

function Slider({ step, setStep }) {
  return (
    <div>
      <input
        type="range"
        name=""
        id=""
        min={1}
        max={10}
        value={step}
        onChange={(e) => setStep(Number(e.target.value))}
      />
      <span>{step}</span>
    </div>
  );
}

function Counter({ step, setStep }) {
  const [count, setCount] = useState(0);
  const date = new Date();
  date.setDate(date.getDate() + count);
  const formattedDate = date.toDateString();
  console.log(date.toDateString());
  function handleReset() {
    setCount(0);
    setStep(1);
  }
  function handleInput(e) {
    const value = Number(e.target.value);
    if (!isNaN(value)) setCount(value);
  }

  return (
    <>
      <button onClick={() => setCount((prev) => prev - step)}>-</button>
      <input type="text" value={count} onChange={handleInput} />
      <button onClick={() => setCount((prev) => prev + step)}>+</button>
      <br />
      <strong>{formattedDate}</strong>
      <br />
      {count !== 0 || step !== 1 ? (
        <button onClick={handleReset}>RESET</button>
      ) : null}
    </>
  );
}

export default App;
