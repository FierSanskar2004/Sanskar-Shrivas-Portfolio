export default function Card(props) {
  return (
    <div className="card">
      <h2>{props.header}</h2>
      <p>{props.data}</p>
    </div>
  );
}
