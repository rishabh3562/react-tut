import { useState } from "react";

export default function Demo() {
  let normalCount = 0; // normal variable
  const [stateCount, setStateCount] = useState(0); // state

  const increaseNormal = () => {
    normalCount += 1;
    console.log("Normal:", normalCount);
  };

  const increaseState = () => {
    setStateCount(stateCount + 1);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Normal Variable: {normalCount}</h2>
      <button onClick={increaseNormal}>Increase Normal</button>

      <hr />

      <h2>State Variable: {stateCount}</h2>
      <button onClick={increaseState}>Increase State</button>
    </div>
  );
}
