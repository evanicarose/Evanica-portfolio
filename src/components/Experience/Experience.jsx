import React from "react";

import styles from "./Experience.module.css";
import skills from "../../data/skills.json";
import history from "../../data/history.json";
import { getImageUrl } from "../../utils";

const formatDates = (startDate, endDate) => {
  if (!endDate || startDate === endDate) {
    return startDate;
  }

  return `${startDate} - ${endDate}`;
};

export const Experience = () => {
  return (
    <section className={styles.container} id="experience">
      <h2 className={styles.title}>Experience</h2>
      <div className={styles.content}>
        <div className={styles.skills}>
          {skills.map((skill, id) => {
            return (
              <div key={id} className={styles.skill}>
                <div className={styles.skillImageContainer}>
                  {skill.imageSrc ? (
                    <img src={getImageUrl(skill.imageSrc)} alt={skill.title} />
                  ) : (
                    <span>{skill.title.slice(0, 2)}</span>
                  )}
                </div>
                <p>{skill.title}</p>
              </div>
            );
          })}
        </div>
        <ul className={styles.history}>
          {history.map((historyItem, id) => {
            return (
              <li key={id} className={styles.historyItem}>
                {historyItem.imageSrc ? (
                  <img
                    src={getImageUrl(historyItem.imageSrc)}
                    alt={`${historyItem.organisation} logo`}
                  />
                ) : (
                  <div className={styles.historyFallback} aria-hidden="true">
                    {historyItem.organisation.charAt(0)}
                  </div>
                )}
                <div className={styles.historyItemDetails}>
                  <h3>{`${historyItem.role}, ${historyItem.organisation}`}</h3>
                  <p>{formatDates(historyItem.startDate, historyItem.endDate)}</p>
                  {historyItem.experiences?.length > 0 && (
                    <ul>
                      {historyItem.experiences.map((experience, experienceId) => {
                        return <li key={experienceId}>{experience}</li>;
                      })}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
