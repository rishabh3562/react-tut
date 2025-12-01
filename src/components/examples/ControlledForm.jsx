import { useState } from "react";

export default function FormDemo() {
  const [name, setName] = useState("");

  return (
    <div style={{ padding: 20 }}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type your name"
      />
      <p>You typed: {name}</p>
    </div>
  );
}
