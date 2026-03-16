import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Neuro Tools — who I am and how I evaluate tools for neuroscience and psychology students.",
};

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>About Neuro Tools</h1>
        <p className={styles.lead}>
          An independent resource built by a neuroscience researcher
          based in Switzerland and Portugal.
        </p>
      </header>

      <section className={styles.section}>
        <h2>Why I built this</h2>
        <p>
          I&apos;m a graduate researcher working at the intersection of neuroscience
          and psychology, with a focus on olfactory perception using fMRI and
          custom olfactometers. Outside the scanner room, I spend a lot of time
          programming, analysing data, and managing references. I built Neuro
          Tools to share what I&apos;ve learned about the software and workflows that
          actually hold up under real research demands.
        </p>
      </section>

      <section className={styles.section}>
        <h2>How I evaluate tools</h2>
        <p>
          Every tool I recommend has been tested in my own academic workflow —
          writing literature reviews, managing citations, analysing imaging data,
          and collaborating on papers. I evaluate on cost, learning curve,
          platform support, and how well a tool fits into a working
          researcher&apos;s day-to-day.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Editorial independence</h2>
        <p>
          Some guides contain affiliate links. These never influence my
          recommendations. I select tools first, then check whether an affiliate
          programme exists. If a tool is the best option, I recommend it whether
          or not I earn a commission.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Get in touch</h2>
        <p>
          Found an error or have a suggestion? I&apos;d genuinely appreciate it.
          Reach out via the GitHub repository or drop me an email.
        </p>
      </section>
    </div>
  );
}
