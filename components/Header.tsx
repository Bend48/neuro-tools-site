import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <svg
            width="26"
            height="26"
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
          <span className={styles.logoText}>Neuro Tools</span>
        </Link>
        <nav className={styles.nav} aria-label="Main navigation">
          <Link href="/" className={styles.navLink}>Guides</Link>
          <Link href="/about" className={styles.navLink}>About</Link>
        </nav>
      </div>
    </header>
  );
}
