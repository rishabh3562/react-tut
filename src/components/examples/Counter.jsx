import { useState } from "react";

export default function CounterDemo() {
    const [count, setCount] = useState(0);

    return (
        <div style={{ padding: 20 }}>
            <h2>Count: {count}</h2>
            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}
