import { useState } from "react";

export default function Login() {
  const [u, setU] = useState(""),
        [p, setP] = useState(""),
        [m, setM] = useState("");

  return (
    <div className="box">
      <p><b>User Name</b></p>
      <input onChange={e => setU(e.target.value)} />

      <p><b>Password</b></p>
      <input type="password" onChange={e => setP(e.target.value)} />

      <br /><br />

      <button onClick={() => setM(u==="admin"&&p==="admin"?"Login Success":"Login Failed")}>
        Login
      </button>

      <h1>{m}</h1>
    </div>
  );
}