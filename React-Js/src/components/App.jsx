import React, { useState } from "react";
import "../App.css";
const App = () => {
  const [name, setName] = useState("");
  const [inputName, setNameInput] = useState("");
  const [email, setEmail] = useState("");
  const [inputEmail, setEmailInput] = useState("");
  const [password, setPassword] = useState("");
  const [inputPassword, setPasswordInput] = useState("");

  function submit(e) {
    e.preventDefault();
    setNameInput(name);
    setEmailInput(email);
    setPasswordInput(password);
    console.log("name", name);
  }
  return (
    <div>
      <form action="" onSubmit={submit}>
        <h1>Form Login</h1>
        <div className="input-group">
          <label htmlFor="">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
          />
        </div>

        <div className="input-group">
          <label htmlFor="">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
          />
        </div>

        <div className="input-group">
          <label htmlFor="">Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
          />
        </div>

        <button className="btn">Submit</button>
      </form>
      <h1>Name:{inputName}</h1>
      <h1>Name:{inputEmail}</h1>
      <h1>Name:{inputPassword}</h1>
    </div>
  );
};

export default App;
