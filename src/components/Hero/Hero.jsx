import React from "react";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Neha</h1>
        <p className={styles.description}>
          Full-Stack software developer with 2 years of hands-on experience,
          currently pursuing an M.Sc. in Computer Science at Universit¨at
          Siegen. My strengths include frontend development, crafting intuitive
          and responsive web interfaces, efficiently working with large
          datasets, and leading teams with a collabo- rative mindset. I’m
          passionate about building smart, user-focused solutions and
          continuously expanding my skill set.
        </p>
        <a href="NehaRai018@gmail.com" className={styles.contactBtn}>
          Contact Me
        </a>
      </div>
      <img
        src={"../../assets/hero/myImage.png"}
        alt="Hero image of me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
