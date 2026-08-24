import React from "react";

import styles from "./Contact.module.css";
import { getImageUrl } from "../../utils";

const RESUME_PATH = "/resume.pdf";

export const Contact = () => {
  return (
    <footer id="contact" className={styles.container}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Contact</p>
        <h2 className={styles.title}>Let’s work together</h2>
        <p className={styles.description}>
          Open to full-stack roles, freelance work, and product collaborations.
        </p>

        <div className={styles.actions}>
          <a
            className={styles.primaryBtn}
            href="mailto:0417evanicarose@gmail.com"
          >
            Email Me
          </a>
          <a
            className={styles.secondaryBtn}
            href={RESUME_PATH}
            target="_blank"
            rel="noopener noreferrer"
          >
            Preview Resume
          </a>
        </div>

        <ul className={styles.links}>
          <li>
            <a href="mailto:0417evanicarose@gmail.com">
              <span className={styles.icon}>
                <img src={getImageUrl("contact/emailIcon.png")} alt="" />
              </span>
              <span className={styles.linkText}>
                <span>Email</span>
                <small>0417evanicarose@gmail.com</small>
              </span>
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/evanica-rose-juarbal-3105b4312/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.icon}>
                <img src={getImageUrl("contact/linkedinIcon.png")} alt="" />
              </span>
              <span className={styles.linkText}>
                <span>LinkedIn</span>
                <small>Evanica Rose Juarbal</small>
              </span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/ekayake04"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.icon}>
                <img src={getImageUrl("contact/githubIcon.png")} alt="" />
              </span>
              <span className={styles.linkText}>
                <span>GitHub</span>
                <small>ekayake04</small>
              </span>
            </a>
          </li>
        </ul>
      </div>

      <div className={styles.bottom}>
        <p>© 2026 Evanica Rose Juarbal</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
};
