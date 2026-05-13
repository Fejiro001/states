import CounterFour from "./components/CounterFour";
import CounterOne from "./components/CounterOne";
import CounterThree from "./components/CounterThree";
import CounterTwo from "./components/CounterTwo";
import Greetings from "./components/Greetings";

function App() {
  return (
    <main className="container">
      <CounterOne />
      <CounterTwo />
      <CounterThree />
      <Greetings />
      <CounterFour />
    </main>
  );
}

export default App;
