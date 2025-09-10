import "./App.css";
import Exercise1 from "./components/Exercise1";
import Exercise2 from "./components/Exercise2";
import Exercise3 from "./components/Exercise3";
import Exercise4 from "./components/Exercise4";
import Exercise5 from "./components/Exercise5";

function App() {
  return (
    <div className="App" style={{ padding: "20px" }}>
      <h1>Bài thực hành ReactJS</h1>
      <Exercise1 />
      <hr />
      <Exercise2 />
      <hr />
      <Exercise3 />
      <hr />
      <Exercise4 />
      <hr />
      <Exercise5 />
    </div>
  );
}

export default App;
