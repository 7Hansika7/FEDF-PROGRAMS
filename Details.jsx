export default function Details({ d }) {
  return (
    <>
      <h3>Details</h3>

      <p><b>User Name :</b> {d.user}</p>
      <p><b>Mobile :</b> {d.mobile}</p>
      <p><b>Email :</b> {d.email}</p>
      <p><b>Address :</b> {d.address}</p>
    </>
  );
}