import "./Home.css";

export default function Home({ onCreate, onSolve }) {
  return (
    <section className="panel center home">
      <h2>Welcome to Quiz Application</h2>
      <p>What would you like to do?</p>
      <div className="home-choices">
        <button className="btn" onClick={onCreate}>Create my own quiz</button>
        <button className="btn primary" onClick={onSolve}>Solve a quiz</button>
      </div>
    </section>
  );
}