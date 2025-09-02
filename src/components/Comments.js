import React, { useState, useEffect } from "react";
import { fetchData, postData } from "../api";

function Comments() {
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");
  const [ticketId, setTicketId] = useState("");
  const [userId, setUserId] = useState("");

  useEffect(() => {
    loadComments();
  }, []);

  async function loadComments() {
    const data = await fetchData("/comments/");
    setComments(data);
  }

  async function addComment(e) {
    e.preventDefault();
    await postData("/comments/", {
      content,
      ticket_id: parseInt(ticketId),
      user_id: parseInt(userId),
    });
    setContent("");
    setTicketId("");
    setUserId("");
    loadComments();
  }

  return (
    <div>
      <h2>Comments</h2>
      <form onSubmit={addComment}>
        <input
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <input
          placeholder="Ticket ID"
          value={ticketId}
          onChange={(e) => setTicketId(e.target.value)}
        />
        <input
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <button type="submit">Add Comment</button>
      </form>

      <ul>
        {comments.map((c) => (
          <li key={c.comment_id}>
            {c.content} (Ticket {c.ticket_id}, User {c.user_id})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Comments;
