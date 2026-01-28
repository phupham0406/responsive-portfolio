import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

export default function Header() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.className = dark ? "dark" : "";
  }, [dark]);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <h2 className="logo">MyPortfolio</h2>

        <nav>
          <a href="#hero">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="theme-btn" onClick={() => setDark(!dark)}>
          {dark ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </header>
  );
}
