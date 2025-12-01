import { useRef, useState } from "react";

export default function RefDemo() {
  const ref = useRef(0);
  const [state, setState] = useState(0);

  return (
    <div style={{ padding: 20 }}>
      <h3>Ref: {ref.current}</h3>
      <button onClick={() => (ref.current += 1)}>Increase Ref</button>

      <hr />

      <h3>State: {state}</h3>
      <button onClick={() => setState(state + 1)}>Increase State</button>
    </div>
  );
}
