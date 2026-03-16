import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle cx="14" cy="14" r="12.5" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M9 14c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <circle cx="14" cy="14" r="2" fill="currentColor" />
              </svg>
              <span>Neuro Tools</span>
            </Link>
            <p className={styles.tagline}>
              Tool guides for neuroscience &amp; psychology students, by a working researcher.
            </p>
          </div>
          <nav className={styles.nav} aria-label="Footer navigation">
            <Link href="/">Guides</Link>
            <Link href="/about">About</Link>
          </nav>
        </div>
        <div className={styles.bottom}>
          <p className={styles.copy}>
            &copy; {new Date().getFullYear()} Neuro Tools. All rights reserved.
          </p>
          <div className={styles.legal}>
            <p className={styles.disclaimer}>
              Recommendations are based on first-hand testing in academic
              research. Some links may be affiliate links.
            </p>
            <a
              href="https://www.perplexity.ai/computer"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.attribution}
            >
              Created with Perplexity Computer
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
