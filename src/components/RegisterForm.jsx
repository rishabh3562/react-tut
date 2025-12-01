import { useState } from "react";
import axios from "axios";

export default function RegisterForm() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    password: "",
    role: "",
  });

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    const res = await axios.post(
      "http://localhost:8000/api/v1/auth/register",
      form
    );
    console.log(res.data);
  };

  return (
    <form onSubmit={submit}>
      <input
        name="name"
        value={form.name}
        onChange={update}
        placeholder="Name"
      />

      <input
        name="age"
        value={form.age}
        onChange={update}
        placeholder="Age"
        type="number"
      />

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

      <input
        name="role"
        value={form.role}
        onChange={update}
        placeholder="Role"
      />

      <button type="submit">Register</button>
    </form>
  );
}
