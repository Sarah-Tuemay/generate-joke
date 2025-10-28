import React from "react";
import { Joke } from "./components/Joke";

const App = () => {
  return (
    <div className="App">
      <h1>Joke generator</h1>
      <Joke />
    </div>
  );
};

export default App;
