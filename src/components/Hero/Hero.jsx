import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import styles from "./Hero.module.css";

const RESUME_PATH = "/resume.pdf";

export const Hero = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [resumeReady, setResumeReady] = useState(null);

  useEffect(() => {
    if (!isResumeOpen) {
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsResumeOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isResumeOpen]);

  const openResumePreview = async () => {
    setResumeReady(null);
    setIsResumeOpen(true);

    try {
      const response = await fetch(RESUME_PATH, { method: "HEAD" });
      setResumeReady(response.ok);
    } catch {
      setResumeReady(false);
    }
  };

  return (
    <section id="top" className={styles.container}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Full-stack developer</p>
        <h1 className={styles.title}>
          Hi, I'm <span>Evanica</span>
        </h1>
        <p className={styles.description}>
          Computer Science graduate building responsive interfaces and reliable
          back-end systems.
        </p>
        <ul className={styles.pills}>
          <li>TypeScript</li>
          <li>React</li>
          <li>Firebase</li>
          <li>AWS</li>
        </ul>
        <div className={styles.actions}>
          <a href="mailto:0417evanicarose@gmail.com" className={styles.contactBtn}>
            Contact Me
          </a>
          <button
            type="button"
            className={styles.resumeBtn}
            onClick={openResumePreview}
          >
            Preview Resume
          </button>
        </div>
      </div>
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />

      {isResumeOpen &&
        createPortal(
          <div
            className={styles.resumeOverlay}
            onClick={() => setIsResumeOpen(false)}
            role="presentation"
          >
            <div
              className={styles.resumeModal}
              role="dialog"
              aria-modal="true"
              aria-labelledby="resume-preview-title"
              onClick={(event) => event.stopPropagation()}
            >
              <div className={styles.resumeHeader}>
                <h2 id="resume-preview-title">Resume</h2>
                <button
                  type="button"
                  className={styles.resumeClose}
                  onClick={() => setIsResumeOpen(false)}
                  aria-label="Close resume preview"
                >
                  ×
                </button>
              </div>

              <div className={styles.resumeBody}>
                {resumeReady === null ? (
                  <p className={styles.resumeEmpty}>Loading preview...</p>
                ) : resumeReady ? (
                  <iframe
                    className={styles.resumeFrame}
                    src={`${RESUME_PATH}#view=FitH`}
                    title="Resume preview"
                  />
                ) : (
                  <p className={styles.resumeEmpty}>
                    Resume coming soon. Check back shortly for a preview.
                  </p>
                )}
              </div>

              {resumeReady && (
                <div className={styles.resumeFooter}>
                  <a
                    className={styles.resumeOpenTab}
                    href={RESUME_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in new tab
                  </a>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
