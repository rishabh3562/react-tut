import { useState, useEffect } from "react";

export default function FetchDemo() {
  const [pic, setPic] = useState("");

  useEffect(() => {
    fetch("https://picsum.photos/300")
      .then((res) => setPic(res.url));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h3>Random Image</h3>
      <img src={pic} alt="Random" />
    </div>
  );
}
