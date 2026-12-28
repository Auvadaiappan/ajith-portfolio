import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../../data";
import "./Projects.css";

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="orb projects__orb" />
      <div className="container">
        <motion.p initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="section-label">My Work</motion.p>
        <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:0.1}} className="section-title">
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>

        <div className="projects__grid">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              className="project-card glass-card"
              initial={{ opacity:0, y:50 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay: i*0.1, duration:0.6 }}
              whileHover={{ y:-6 }}
            >
              <div className="project-card__top">
                <span className="project-card__cat" style={{ color:p.color, background: p.color+'15', borderColor: p.color+'30' }}>{p.category}</span>
                <div className="project-card__icon" style={{ background: p.color+'20', color: p.color }}>
                  <ArrowUpRight size={18}/>
                </div>
              </div>
              <h3 className="project-card__title">{p.title}</h3>
              <p className="project-card__desc">{p.desc}</p>
              <div className="project-card__tags">
                {p.tags.map(t => (
                  <span key={t} className="project-card__tag">{t}</span>
                ))}
              </div>
              <div className="project-card__bar" style={{ background: `linear-gradient(90deg, ${p.color}, transparent)` }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
