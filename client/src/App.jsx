import { useState, useEffect } from "react";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Admin from "./pages/Admin";

function Portfolio({ dark, setDark }) {

  return (
    <>
      <Navbar />

      <button
        id="themeBtn"
        onClick={() => setDark(!dark)}
      >
        {dark ? "☀️" : "🌙"}
      </button>

      <button
        id="topBtn"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
      >
        ⬆
      </button>

      <Home />
      <About />
      <Projects />
      <Footer />
    </>
  );
}

function App() {

  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {

    if (dark) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }

  }, [dark]);

  return (
    <Routes>

      <Route
        path="/"
        element={
          <Portfolio
            dark={dark}
            setDark={setDark}
          />
        }
      />

      <Route
        path="/admin"
        element={
          <Admin
            dark={dark}
            setDark={setDark}
          />
        }
      />

    </Routes>
  );
}

export default App;