import React, { useState, useEffect } from "react";
import { fetchData, postData } from "../api";

function Users() {
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    const data = await fetchData("/users/");
    setUsers(data);
  }

  async function addUser(e) {
    e.preventDefault();
    await postData("/users/", { username, email });
    setUsername("");
    setEmail("");
    loadUsers();
  }

  return (
    <div>
      <h2>Users</h2>
      <form onSubmit={addUser}>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Add User</button>
      </form>

      <ul>
        {users.map((u) => (
          <li key={u.user_id}>
            {u.username} ({u.email})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Users;
