'use client';

import styles from '../../styles/dashboard.module.css';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const router = useRouter();

  const handleGetStarted = () => {
    router.push('/upload');
  };

  return (
    <div className={styles.wrapper}>
      <nav className={styles.navbar}>
        <div className={styles.logo}>NoteVerse</div>
        <div>
          <button className={styles.navBtn} onClick={() => router.push('/login')}>Log in</button>
          <button className={styles.navBtn} onClick={() => router.push('/signup')}>Sign up</button>
        </div>
      </nav>

      <main className={styles.main}>
        <h1 className={styles.heading}>Empowering Students to Learn Together</h1>
        <button className={styles.ctaBtn} onClick={handleGetStarted}>
          Get Started
        </button>

        <div className={styles.features}>
          <div className={styles.card}>
            <h3>Upload Notes</h3>
            <p>Share your notes with others</p>
          </div>
          <div className={styles.card}>
            <h3>Search Notes</h3>
            <p>Find notes for your courses</p>
          </div>
          <div className={styles.card}>
            <h3>Collaborate</h3>
            <p>Work together with classmates</p>
          </div>
        </div>
      </main>
    </div>
  );
}
