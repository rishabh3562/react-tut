// import UserCard from "./UserCard";
export default function UserCard({ user }) {
  return (
    <div style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
      <h3>{user.name}</h3>
      <p>ID: {user.id}</p>
    </div>
  );
}

export default function UserList() {
  const users = [
    { id: 1, name: "Rishabh" },
    { id: 2, name: "Aman" },
  ];

  return (
    <div style={{ padding: 20 }}>
      {users.map((u) => (
        <UserCard key={u.id} user={u} />
      ))}
    </div>
  );
}
