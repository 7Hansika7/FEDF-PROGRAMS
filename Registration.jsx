import { useState } from "react";
import Details from "./Details";

export default function Registration() {
  const [d, setD] = useState({});
  const [r, setR] = useState({});

  return (
    <table border="1" cellPadding="20">
      <tbody>
        <tr>
          <td style={{ width: "300px" }}>
            <h3>Registration</h3>

            <p><label>User Name</label><input onChange={e => setD({ ...d, user: e.target.value })} /></p>

            <p><label>Mobile</label><input onChange={e => setD({ ...d, mobile: e.target.value })} /></p>

            <p><label>Email</label><input onChange={e => setD({ ...d, email: e.target.value })} /></p>

            <p><label>Address</label><input onChange={e => setD({ ...d, address: e.target.value })} /></p>

            <button onClick={() => setR(d)}>Register</button>
          </td>

          <td style={{ width: "300px" }}>
            <Details d={r} />
          </td>
        </tr>
      </tbody>
    </table>
  );
}