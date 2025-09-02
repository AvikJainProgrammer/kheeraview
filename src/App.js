import React from "react";
import Users from "./components/Users";
import Projects from "./components/Projects";
import Tickets from "./components/Tickets";
import Comments from "./components/Comments";

function App() {
  return (
    <div>
      <h1>Ticketing System</h1>
      <Users />
      <Projects />
      <Tickets />
      <Comments />
    </div>
  );
}

export default App;
