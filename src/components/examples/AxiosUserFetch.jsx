import { useEffect, useState } from "react";
import axios from "axios";

export default function UsersFetch() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/v1/users");
      setUsers(res.data);
    } catch (err) {
      console.log("Error fetching users:", err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Users</h2>

      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        users.map((u, i) => (
          <div key={i} style={{ marginBottom: "10px" }}>
            <strong>{u.name}</strong> — {u.email}
          </div>
        ))
      )}
    </div>
  );
}
