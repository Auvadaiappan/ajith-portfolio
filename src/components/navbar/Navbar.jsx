import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

const links = ["Home","About","Skills","Experience","Projects","Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16,1,0.3,1] }}
    >
      <div className="navbar__inner container">
        <a href="#home" className="navbar__logo">
          <span className="gradient-text">A</span>uvadaiappan
        </a>

        <ul className="navbar__links">
          {links.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="navbar__link">{l}</a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="btn btn--primary navbar__cta">Let's Talk</a>

        <button className="navbar__burger" onClick={() => setOpen(!open)}>
          {open ? <X size={22}/> : <Menu size={22}/>}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="navbar__mobile"
            initial={{ opacity:0, y:-20 }}
            animate={{ opacity:1, y:0 }}
            exit={{ opacity:0, y:-20 }}
          >
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>
                {l}
              </a>
            ))}
            <a href="#contact" className="btn btn--primary" onClick={() => setOpen(false)}>Let's Talk</a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
