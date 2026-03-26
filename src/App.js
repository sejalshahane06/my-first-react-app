import React, { useState } from "react";
import "./App.css";
import Student from "./students";

function App() {
  const [message, setMessage] = useState("");

  return (
    <div className="App">
      <h1>My First React App</h1>
      <p>Name: Sejal Shahane</p>
      <p>Course: BTech ECE</p>
      <p>I am learning React and creating my first application.</p>

      <Student />

      <button onClick={() => setMessage("Welcome to React Learning!")}>
        Click Me
      </button>

      <p>{message}</p>
    </div>
  );
}

export default App;