import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { profile } from "../../data";
import "./About.css";

const fadeUp = (delay=0) => ({
  initial: { opacity:0, y:40 },
  whileInView: { opacity:1, y:0 },
  viewport: { once:true },
  transition: { duration:0.7, delay, ease:[0.16,1,0.3,1] },
});

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="orb about__orb" />
      <div className="container">
        <motion.p {...fadeUp(0)} className="section-label">About Me</motion.p>
        <div className="about__grid">
          <div className="about__left">
            <motion.h2 {...fadeUp(0.1)} className="section-title">
              Turning Business Problems into<br/>
              <span className="gradient-text">Elegant Salesforce Solutions</span>
            </motion.h2>
            <motion.p {...fadeUp(0.2)} className="about__text">
              I'm a Senior Salesforce Engineer & Solution Architect with 2+ years of experience delivering end-to-end CRM and ERP solutions across real estate, banking, retail, food & beverage, education, and manufacturing.
            </motion.p>
            <motion.p {...fadeUp(0.3)} className="about__text">
              From architecting a full-scale HRMS on Salesforce Experience Cloud to delivering enterprise ERP Sales modules at Rootstock Software — I bring deep technical expertise and a problem-first mindset to every project.
            </motion.p>
            <motion.div {...fadeUp(0.4)} className="about__links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn--outline">LinkedIn</a>
              <a href={profile.trailhead} target="_blank" rel="noreferrer" className="btn btn--outline">Trailhead</a>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn--primary">Download CV</a>
            </motion.div>
          </div>

          <motion.div {...fadeUp(0.2)} className="about__right">
            {[
              { label:"Current Role", value: `${profile.role} @ ${profile.company}` },
              { label:"Location", value: profile.location },
              { label:"Experience", value: "2+ Years" },
              { label:"Certifications", value: "8x Salesforce Certified" },
              { label:"Specialisation", value: "Apex · LWC · Integrations · Architecture" },
              { label:"Email", value: profile.email },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="about__info-row glass-card"
                initial={{ opacity:0, x:30 }}
                whileInView={{ opacity:1, x:0 }}
                viewport={{ once:true }}
                transition={{ delay: 0.1 + i*0.07, duration:0.5 }}
              >
                <span className="about__info-label">{item.label}</span>
                <span className="about__info-value">{item.value}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
