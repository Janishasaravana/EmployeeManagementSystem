import { useState } from "react";

function Register(){

  const [name, setName] = useState("");
  const [mail, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [mess, setMess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if(name === "" || mail === "" || password === "" || role === ""){
      setMess("Fill all required fields");
      return;
    }

    fetch("http://localhost:8080/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: name,
        mail: mail,
        password: password,
        role: role
      })
    })
    .then(res => res.text())
    .then(data => {
      setMess(data);
    })
    .catch(err => {
      console.log(err);
      setMess("Registration failed");
    });
  };

  return(
    <div className="cont">
      <h3>REGISTER FORM</h3>

      <form onSubmit={handleSubmit}>
        <div className="cont1">

          <label>NAME</label>
          <input 
            type="text"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <br />

          <label>MAIL</label>
          <input 
            type="mail"
            value={mail}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <br />

          <label>PASSWORD</label>
          <input 
            type="password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <br />

          <label>ROLE</label>
          <input 
            type="text"
            value={role}
            onChange={(e)=>setRole(e.target.value)}
          />

        </div>

        <br />

        <button className="btn btn-success btn-lg" type="submit">Register</button>

      </form>

      <p>{mess}</p>
    </div>
  )
}

export default Register;