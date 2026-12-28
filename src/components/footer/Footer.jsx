import { GitFork, ExternalLink, Mail } from "lucide-react";
import { profile } from "../../data";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="gradient-text" style={{fontFamily:"Unbounded",fontWeight:800}}>Auvadaiappan S</span>
          <p>Senior Salesforce Engineer · 8x Certified</p>
        </div>
        <div className="footer__links">
          {["Home","About","Skills","Experience","Projects","Contact"].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>
          ))}
        </div>
        <div className="footer__socials">
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><ExternalLink size={18}/></a>
          <a href={profile.github} target="_blank" rel="noreferrer"><GitFork size={18}/></a>
          <a href={`mailto:${profile.email}`}><Mail size={18}/></a>
        </div>
      </div>
      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} Auvadaiappan S · Built with React & Framer Motion</p>
      </div>
    </footer>
  );
}
