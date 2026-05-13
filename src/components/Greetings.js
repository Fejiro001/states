import { useState } from "react";

function Greetings() {
  const [userName, setUserName] = useState("");

  const displayUserName = (e) => {
    setUserName(e.target.value);
  };

  return (
    <section>
      <h2>Welcome to React, {userName}</h2>
      <form>
        <input className="greeting-input" onChange={displayUserName} type="text" placeholder="Enter your name"></input>
      </form>
    </section>
  );
}

export default Greetings;
