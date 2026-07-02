import { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [jokes, setJokes] = useState([]);

  useEffect(() => {
    axios.get('/api/jokes')
    .then((response) => {
      setJokes(response.data); 
    })
    .catch((error) => {
      console.log(error)("Error fetching jokes:", error);
    });
  }, []);

  return (
    <>
      <h1>Fullstack</h1>
      <h2>Jokes: {jokes.length}</h2>

      {jokes.map((joke) => (
        <div key={joke.id}>
          <h3>{joke.id}</h3>
          <p>{joke.joke}</p>
        </div>
      ))}
    </>
  );
}

export default App;