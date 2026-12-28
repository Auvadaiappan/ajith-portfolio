import { motion } from "framer-motion";
import { skills } from "../../data";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="orb skills__orb" />
      <div className="container">
        <motion.p initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="section-label">Tech Stack</motion.p>
        <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:0.1}} className="section-title">
          Technical <span className="gradient-text">Expertise</span>
        </motion.h2>
        <div className="skills__grid">
          {skills.map((group, gi) => (
            <motion.div
              key={group.category}
              className="skills__group glass-card"
              initial={{ opacity:0, y:40 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay: gi * 0.1, duration: 0.6 }}
            >
              <h3 className="skills__group-title">{group.category}</h3>
              <div className="skills__pills">
                {group.items.map((item, ii) => (
                  <motion.span
                    key={item}
                    className="skills__pill"
                    initial={{ opacity:0, scale:0.8 }}
                    whileInView={{ opacity:1, scale:1 }}
                    viewport={{ once:true }}
                    transition={{ delay: gi*0.1 + ii*0.04 }}
                    whileHover={{ scale:1.05 }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
