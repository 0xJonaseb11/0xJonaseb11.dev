import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";

export default function AppHeader() {
  const { pathname, hash } = useLocation();
  const [dark, setDark] = useState(document.documentElement.dataset.theme === "dark");
  const [open, setOpen] = useState(false);
  const links = [
    ["/#work", "Work"],
    ["/#experience", "Experience"],
    ["#resume", "Résumé"],
    ["/#contact", "Contact"],
  ];

  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    if (open) document.querySelector("#menu a").focus();
  }, [open]);

  function switchTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try { localStorage.setItem("theme", theme); } catch { /* Session-only theme. */ }
  }

  return (
    <header className="site-header wrap" onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }} onKeyDown={e => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        document.getElementById("menu-button").focus();
      }
    }}>
      <Link className="brand flex items-center gap-3" to="/" onClick={() => setOpen(false)}>
        <img src="/icon-192.png" width="44" height="44" alt="" />
        Jonas Sebera
      </Link>
      <nav className={open ? "menu open" : "menu"} aria-label="Main" id="menu">
        {links.map(([to, label]) => (
          <Link key={to} to={to} onClick={() => setOpen(false)}
            aria-current={(hash ? to.endsWith(hash) : pathname.startsWith("/projects") && label === "Work") ? "location" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      <div className="header-actions flex items-center">
        <button className="icon" onClick={switchTheme} aria-label={dark ? "Use light mode" : "Use dark mode"}>
          {dark ? <FiSun /> : <FiMoon />}
        </button>
        <button id="menu-button" className="icon" aria-expanded={open} aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
}
