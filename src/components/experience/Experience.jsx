import { motion } from "framer-motion";
import { experience } from "../../data";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="orb experience__orb" />
      <div className="container">
        <motion.p initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="section-label">Work History</motion.p>
        <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:0.1}} className="section-title">
          Professional <span className="gradient-text">Experience</span>
        </motion.h2>

        <div className="experience__timeline">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.role + exp.company}
              className="exp__item"
              initial={{ opacity:0, x:-40 }}
              whileInView={{ opacity:1, x:0 }}
              viewport={{ once:true }}
              transition={{ delay: i*0.15, duration:0.7, ease:[0.16,1,0.3,1] }}
            >
              <div className="exp__dot-wrap">
                <div className="exp__dot" style={{ background: exp.color }} />
                {i < experience.length-1 && <div className="exp__line" />}
              </div>

              <div className="exp__card glass-card">
                <div className="exp__header">
                  <div>
                    <div className="exp__company" style={{ color: exp.color }}>{exp.company} · {exp.location}</div>
                    <h3 className="exp__role">{exp.role}</h3>
                  </div>
                  <span className="exp__period">{exp.period}</span>
                </div>
                <ul className="exp__points">
                  {exp.points.map((p, pi) => (
                    <motion.li
                      key={pi}
                      initial={{ opacity:0 }}
                      whileInView={{ opacity:1 }}
                      viewport={{ once:true }}
                      transition={{ delay: i*0.1 + pi*0.05 }}
                    >
                      <span className="exp__bullet" style={{ color: exp.color }}>▸</span>
                      {p}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
