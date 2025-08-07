import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Exercise1 from "./exercises/exercise1";
import Exercise2 from "./exercises/exercise2";
import Exercise3 from "./exercises/exercise3";
import Exercise4 from "./exercises/exercise4";
import Exercise5 from "./exercises/exercise5";
import Exercise6 from "./exercises/exercise6";
import Exercise7 from "./exercises/exercise7";
import Exercise8 from "./exercises/exercise8";
import Exercise9 from "./exercises/exercise9";
import Exercise10 from "./exercises/exercise10";
import Exercise11 from "./exercises/exercise11";

export default function App() {
  return (
    <div>
      <nav>
        <div style={{
          color: '#000000ff',
          fontSize: '2rem',
          textAlign: 'center',    
          margin: '50px',    
        }}>
          <NavLink to="/" style={{
            textDecoration: 'none', 
          }}>Home</NavLink> |{" "}
          <NavLink to="/about" style={{
            textDecoration: 'none', 
          }}>About</NavLink> |{" "}
          <NavLink to="/contact" style={{
            textDecoration: 'none', 
          }}>Contact</NavLink> |{" "}
        </div>

        <div style={{
          textAlign: 'center',
        }}>
          <NavLink to="/exercise1" style={{
            textDecoration: 'none'
          }}
          >Exercise 1</NavLink> |{" "}
          <NavLink to="/exercise2" style={{
            textDecoration: 'none'
          }}>Exercise 2</NavLink> |{" "}
          <NavLink to="/exercise3" style={{
            textDecoration: 'none'
          }}>Exercise 3</NavLink> |{" "}
          <NavLink to="/exercise4" style={{
            textDecoration: 'none'
          }}>Exercise 4</NavLink> |{" "}
          <NavLink to="/exercise5" style={{
            textDecoration: 'none'
          }}>Exercise 5</NavLink> |{" "}
          <NavLink to="/exercise6" style={{
            textDecoration: 'none'
          }}>Exercise 6</NavLink> |{" "}
          <NavLink to="/exercise7" style={{
            textDecoration: 'none'
          }}>Exercise 7</NavLink> |{" "}
          <NavLink to="/exercise8" style={{
            textDecoration: 'none'
          }}>Exercise 8</NavLink> |{" "}
          <NavLink to="/exercise9" style={{
            textDecoration: 'none'
          }}>Exercise 9</NavLink> |{" "}
          <NavLink to="/exercise10" style={{
            textDecoration: 'none'
          }}>Exercise 10</NavLink> |{" "}
          <NavLink to="/exercise11" style={{
            textDecoration: 'none'
          }}>Exercise 11</NavLink>
        </div>

      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/exercise1" element={<Exercise1 />} />
        <Route path="/exercise2" element={<Exercise2 />} />
        <Route path="/exercise3" element={<Exercise3 />} />
        <Route path="/exercise4" element={<Exercise4 />} />
        <Route path="/exercise5" element={<Exercise5 />} />
        <Route path="/exercise6" element={<Exercise6 />} />
        <Route path="/exercise7" element={<Exercise7 />} />
        <Route path="/exercise8" element={<Exercise8 />} />
        <Route path="/exercise9" element={<Exercise9 />} />
        <Route path="/exercise10" element={<Exercise10 />} />
        <Route path="/exercise11" element={<Exercise11 />} />
      </Routes>
    </div>
  );
}
