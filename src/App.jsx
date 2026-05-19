import { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Home from './home';
import About from './About';
import Contact from './contact';
function App() {

  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  }
  const decrement = () => {
    setCount(count - 1);
  }
  const reset = () => {
    setCount(0);
  }

  return (
    <div>

      <Router>
        <div>
          {/* Navigation Bar */}
          <nav style={{ background: "#eee", padding: "10px" }}>
            <Link to="/" style={{ margin: "10px" }}>Home</Link>
            <Link to="/about" style={{ margin: "10px" }}>About</Link>
            <Link to="/contact" style={{ margin: "10px" }}>Contact</Link>
          </nav>

          {/* Routes */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </Router>

      <h1>Counter App</h1>
      <h2>Counter Value : {count}</h2>
      <button onClick={increment}>increment</button>
      <button onClick={decrement}>decrement</button>
      <button onClick={reset}>reset</button>
    </div>
  )
}
export default App;