import { useState } from "react";
import axios from "axios";

export default function LoginForm() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    const res = await axios.post(
      "http://localhost:8000/api/v1/auth/login",
      form
    );
    console.log(res.data);
  };

  return (
    <form onSubmit={submit}>
      <input
        name="email"
        value={form.email}
        onChange={update}
        placeholder="Email"
      />

      <input
        name="password"
        value={form.password}
        onChange={update}
        type="password"
        placeholder="Password"
      />

      <button type="submit">Login</button>
    </form>
  );
}
