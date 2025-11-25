import Greeting from "./components/Greeting";
import Counter from "./components/Counter";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <Greeting name="Richard" />
      <Counter />
    </div>
  );
}

export default App;
