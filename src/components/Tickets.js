import React, { useState, useEffect } from "react";
import { fetchData, postData } from "../api";

function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [projectId, setProjectId] = useState("");
  const [userId, setUserId] = useState("");

  useEffect(() => {
    loadTickets();
  }, []);

  async function loadTickets() {
    const data = await fetchData("/tickets/");
    setTickets(data);
  }

  async function addTicket(e) {
    e.preventDefault();
    await postData("/tickets/", {
      title,
      description,
      project_id: parseInt(projectId),
      user_id: parseInt(userId),
    });
    setTitle("");
    setDescription("");
    setProjectId("");
    setUserId("");
    loadTickets();
  }

  return (
    <div>
      <h2>Tickets</h2>
      <form onSubmit={addTicket}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          placeholder="Project ID"
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
        />
        <input
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <button type="submit">Add Ticket</button>
      </form>

      <ul>
        {tickets.map((t) => (
          <li key={t.ticket_id}>
            {t.title} – {t.description} (Project {t.project_id}, User{" "}
            {t.user_id})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tickets;
