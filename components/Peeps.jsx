export default function Friends() {
  let arr = ["Raja", "Mohan", "Karim", "Dushashan"];
  return (
    <>
    <h1>Friends</h1>
    <ul>
        {arr.map((man) => (
          <li key={man}>{man}</li>
    ))}
      </ul>
    </>
  );
}
