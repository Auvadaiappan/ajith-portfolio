import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, ExternalLink, GitFork, Send, CheckCircle } from "lucide-react";
import { profile } from "../../data";
import "./Contact.css";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const frameRef = useRef();
  const formRef = useRef();

  function handleSubmit() {
    setTimeout(() => {
      setSubmitted(true);
      formRef.current?.reset();
    }, 800);
  }

  return (
    <section id="contact" className="section contact">
      <div className="orb contact__orb1" />
      <div className="orb contact__orb2" />
      <div className="container">
        <motion.p initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="section-label">Get In Touch</motion.p>
        <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:0.1}} className="section-title">
          Let's <span className="gradient-text">Work Together</span>
        </motion.h2>

        <div className="contact__grid">
          <motion.div initial={{opacity:0,x:-40}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:0.7}} className="contact__info">
            <p className="contact__tagline">Got an opportunity, project or just want to say hello? Drop a message — I'll get back within 24 hours.</p>
            <div className="contact__links">
              <a href={`mailto:${profile.email}`} className="contact__link glass-card">
                <Mail size={20} color="var(--violet)"/>
                <div>
                  <div className="contact__link-label">Email</div>
                  <div className="contact__link-value">{profile.email}</div>
                </div>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact__link glass-card">
                <ExternalLink size={20} color="#0A66C2"/>
                <div>
                  <div className="contact__link-label">LinkedIn</div>
                  <div className="contact__link-value">Auvadaiappan S</div>
                </div>
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="contact__link glass-card">
                <GitFork size={20} color="var(--muted)"/>
                <div>
                  <div className="contact__link-label">GitHub</div>
                  <div className="contact__link-value">Auvadaiappan</div>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div initial={{opacity:0,x:40}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:0.7}} className="contact__form-wrap glass-card">
            <iframe name="sf-frame" ref={frameRef} style={{display:"none"}} onLoad={() => submitted || handleSubmit()} />
            {submitted ? (
              <div className="contact__success">
                <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:"spring",bounce:0.5}}>
                  <CheckCircle size={56} color="var(--violet)" strokeWidth={1.5}/>
                </motion.div>
                <h3>Message Received! 🚀</h3>
                <p>Your details are logged in my CRM. I'll review and get back to you soon!</p>
                <button className="btn btn--outline" onClick={() => setSubmitted(false)}>Send Another</button>
              </div>
            ) : (
              <form
                ref={formRef}
                action="https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8&orgId=00DdM000002PF67"
                method="POST"
                target="sf-frame"
                onSubmit={handleSubmit}
              >
                <input type="hidden" name="oid" value="00DdM000002PF67"/>
                <input type="hidden" name="retURL" value="https://auvadaiappan.github.io/ajith-portfolio/"/>
                <input type="hidden" name="lead_source" value="Web"/>
                <div className="contact__row">
                  <div className="contact__field">
                    <label>First Name</label>
                    <input name="first_name" type="text" required placeholder="John"/>
                  </div>
                  <div className="contact__field">
                    <label>Last Name</label>
                    <input name="last_name" type="text" required placeholder="Doe"/>
                  </div>
                </div>
                <div className="contact__field">
                  <label>Email</label>
                  <input name="email" type="email" required placeholder="john@example.com"/>
                </div>
                <div className="contact__field">
                  <label>Phone <span>(optional)</span></label>
                  <input name="phone" type="tel" placeholder="+91 98765 43210"/>
                </div>
                <div className="contact__field">
                  <label>Message</label>
                  <textarea name="description" rows={4} required placeholder="Tell me about your project..."/>
                </div>
                <button type="submit" className="btn btn--primary contact__submit">
                  Send Message <Send size={16}/>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
