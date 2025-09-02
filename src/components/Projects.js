import React, { useState, useEffect } from "react";
import { fetchData, postData, putData, deleteData } from "../api";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    const data = await fetchData("/projects/");
    setProjects(data);
  }

  async function addProject(e) {
    e.preventDefault();
    await postData("/projects/", { name, description });
    setName("");
    setDescription("");
    loadProjects();
  }

  return (
    <div>
      <h2>Projects</h2>
      <form onSubmit={addProject}>
        <input
          placeholder="Project name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Add Project</button>
      </form>

      <ul>
        {projects.map((p) => (
          <li key={p.project_id}>
            {p.name} – {p.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Projects;
