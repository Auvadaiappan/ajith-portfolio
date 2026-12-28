import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin, Briefcase } from "lucide-react";
import { profile, stats, certifications } from "../../data";
import "./Hero.css";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16,1,0.3,1] },
});

export default function Hero() {
  return (
    <section id="home" className="hero">
      {/* Orbs */}
      <div className="orb hero__orb1" />
      <div className="orb hero__orb2" />
      <div className="orb hero__orb3" />

      <div className="container hero__inner">
        {/* Left content */}
        <div className="hero__content">
          <motion.div {...fadeUp(0.1)} className="hero__available">
            <span className="hero__dot" />
            {profile.available}
          </motion.div>

          <motion.h1 {...fadeUp(0.2)} className="hero__name">
            <span className="gradient-text">{profile.name.split(" ")[0]}</span>
            <br />
            {profile.name.split(" ").slice(1).join(" ")}
          </motion.h1>

          <motion.div {...fadeUp(0.3)} className="hero__meta">
            <span><Briefcase size={14}/> {profile.role}</span>
            <span><MapPin size={14}/> {profile.location}</span>
          </motion.div>

          <motion.p {...fadeUp(0.4)} className="hero__intro">{profile.intro}</motion.p>

          <motion.div {...fadeUp(0.5)} className="hero__buttons">
            <a href="#projects" className="btn btn--primary">
              View My Work <ArrowRight size={18}/>
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn--outline">
              <Download size={16}/> Resume
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div {...fadeUp(0.6)} className="hero__stats">
            {stats.map(s => (
              <div key={s.label} className="hero__stat">
                <span className="hero__stat-value gradient-text">{s.value}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — cert badge grid */}
        <motion.div
          className="hero__right"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16,1,0.3,1] }}
        >
          <div className="hero__badge-wrap">
            <div className="hero__badge-label">8x Salesforce Certified</div>
            <div className="hero__badge-grid">
              {certifications.map((c, i) => (
                <motion.div
                  key={c.name}
                  className="hero__cert"
                  style={{ borderColor: c.color + "40", background: c.color + "12" }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.07, duration: 0.4 }}
                  whileHover={{ scale: 1.05, borderColor: c.color }}
                >
                  <span className="hero__cert-dot" style={{ background: c.color }} />
                  <span className="hero__cert-name">{c.name}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Company badge */}
          <motion.div
            className="hero__company glass-card"
            initial={{ opacity:0, y:20 }}
            animate={{ opacity:1, y:0 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <div className="hero__company-dot" />
            <div>
              <div className="hero__company-role">{profile.role}</div>
              <div className="hero__company-name">@ {profile.company}</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="hero__scroll"
        initial={{ opacity:0 }}
        animate={{ opacity:1 }}
        transition={{ delay: 1.5 }}
      >
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </motion.div>
    </section>
  );
}
