"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X, Sun, Moon } from "lucide-react";
import { site } from "@/lib/site";
export default function Header() {
  const [open, setOpen] = useState(false);
const [theme, setTheme] = useState<"dark" | "light">("dark");

useEffect(() => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light" || savedTheme === "dark") {
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
}, []);

const toggleTheme = () => {
  const newTheme = theme === "dark" ? "light" : "dark";

  setTheme(newTheme);
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
};
  return (
    <header className="header">
      <div className="container nav-wrap">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          {/* <span className="brand-mark">C</span> */}
          <img
            style={{ height: "40px", width: "auto" }}
            src="/logotynex2.png"
            alt="logo"
          />
          <span>
            {site.name}
            <small> TECHNOLOGIES</small>
          </span>
        </Link>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "nav-links nav-open" : "nav-links"}>
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            className="nav-cta"
            href="/contact"
            onClick={() => setOpen(false)}
          >
            Let's talk <ArrowUpRight size={16} />
          </Link>
          <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
            </button>
        </nav>
      </div>
    </header>
  );
}
